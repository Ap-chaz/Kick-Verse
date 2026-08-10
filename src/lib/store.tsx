import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import {
  you as seedYou,
  group as seedGroup,
  national as seedNational,
  leagues as seedLeagues,
  notifications as seedNotifications,
  transactions as seedTransactions,
  matchHistory as seedMatchHistory,
  type Player,
  type League,
} from "@/lib/kickverse-data";

const STORAGE_KEY = "kickverse-state-v1";

export type Notif = {
  id: string;
  type: string;
  title: string;
  body: string;
  time: string;
  read?: boolean;
};

export type Txn = {
  id: string;
  label: string;
  amount: number;
  kind: string;
  date: string;
};

export type MatchStatus = "Verified" | "Pending" | "Rejected";

export type MatchRecord = {
  id: string;
  opponent: string;
  score: string;
  result: "W" | "D" | "L";
  status: MatchStatus;
};

export type AdminQueueItem = {
  id: string;
  player: string;
  opponent: string;
  score: string;
  submittedAt: string;
  status: MatchStatus;
};

export type AdminUser = {
  id: string;
  username: string;
  institution: string;
  status: "Active" | "Suspended";
};

export type Profile = {
  username: string;
  fullName: string;
  phone: string;
  county: string;
  institution: string;
  dob: string;
  initials: string;
};

export type ActiveMatch = {
  id: string;
  opponent: string;
  foundAt: number;
};

type State = {
  registered: boolean;
  profile: Profile | null;
  you: typeof seedYou;
  joinedNational: boolean;
  currentWeek: number;
  group: Player[];
  national: Player[];
  leagues: League[];
  notifications: Notif[];
  transactions: Txn[];
  matchHistory: MatchRecord[];
  adminQueue: AdminQueueItem[];
  adminUsers: AdminUser[];
  commissionPercent: number;
  activeMatch: ActiveMatch | null;
};

const initialState: State = {
  registered: false,
  profile: null,
  you: seedYou,
  joinedNational: false,
  currentWeek: 12,
  group: seedGroup,
  national: seedNational,
  leagues: seedLeagues,
  notifications: seedNotifications as Notif[],
  transactions: seedTransactions as Txn[],
  matchHistory: seedMatchHistory as MatchRecord[],
  adminQueue: [],
  adminUsers: [
    { id: "u1", username: "ShadowStrikr", institution: "University of Nairobi", status: "Active" },
    { id: "u2", username: "MaxTheGaffer", institution: "JKUAT", status: "Active" },
    { id: "u3", username: "ZeroChill254", institution: "—", status: "Active" },
  ],
  commissionPercent: 33,
  activeMatch: null,
};

type Action =
  | { type: "REGISTER"; profile: Profile }
  | { type: "JOIN_NATIONAL" }
  | { type: "BUY_EXTRA_MATCHES"; count: number }
  | { type: "START_MATCHMAKING_FOUND"; opponent: string }
  | { type: "CANCEL_MATCH" }
  | { type: "SUBMIT_RESULT"; score: string; result: "W" | "D" | "L" }
  | { type: "ADMIN_REVIEW"; queueId: string; outcome: "Verified" | "Rejected" }
  | { type: "CREATE_LEAGUE"; league: League }
  | { type: "JOIN_LEAGUE"; leagueId: string }
  | { type: "REQUEST_WITHDRAWAL"; amount: number }
  | { type: "DEPOSIT"; amount: number }
  | { type: "SET_COMMISSION"; percent: number }
  | { type: "SUSPEND_USER"; userId: string }
  | { type: "MARK_NOTIFS_READ" }
  | { type: "HYDRATE"; state: State };

function pushNotif(state: State, n: Omit<Notif, "id" | "time">): Notif[] {
  const notif: Notif = { ...n, id: `t${Date.now()}${Math.random().toString(36).slice(2, 6)}`, time: "Just now" };
  return [notif, ...state.notifications];
}

function pushTxn(state: State, t: Omit<Txn, "id" | "date">): Txn[] {
  const txn: Txn = {
    ...t,
    id: `x${Date.now()}${Math.random().toString(36).slice(2, 6)}`,
    date: "Today",
  };
  return [txn, ...state.transactions];
}

function recalcGroup(group: Player[], username: string, newPoints: number): Player[] {
  const updated = group.map((p) =>
    p.username === username ? { ...p, points: newPoints, played: p.played + 1 } : p,
  );
  const sorted = [...updated].sort((a, b) => b.points - a.points);
  return sorted.map((p, i) => ({ ...p, rank: i + 1 }));
}

function syncNationalPoints(national: Player[], username: string, newPoints: number): Player[] {
  return national.map((p) =>
    p.username === username ? { ...p, points: newPoints, played: p.played + 1 } : p,
  );
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE":
      return action.state;

    case "REGISTER":
      return {
        ...state,
        registered: true,
        profile: action.profile,
        you: {
          ...state.you,
          username: action.profile.username,
          initials: action.profile.initials,
          institution: action.profile.institution || state.you.institution,
        },
        notifications: pushNotif(state, {
          type: "announce",
          title: `Welcome, ${action.profile.username}`,
          body: "Your KickVerse profile is ready. Join the National League to get started.",
        }),
      };

    case "JOIN_NATIONAL": {
      const fee = 50;
      return {
        ...state,
        joinedNational: true,
        you: { ...state.you, balance: state.you.balance - fee, matchesRemaining: 20, matchesTotal: 20 },
        transactions: pushTxn(state, { label: `Entry fee — Week ${state.currentWeek}`, amount: -fee, kind: "entry" }),
        notifications: pushNotif(state, {
          type: "payment",
          title: "Payment confirmed",
          body: `KES ${fee} entry for Week ${state.currentWeek} National League.`,
        }),
      };
    }

    case "BUY_EXTRA_MATCHES": {
      const cost = 10;
      return {
        ...state,
        you: {
          ...state.you,
          balance: state.you.balance - cost,
          matchesRemaining: state.you.matchesRemaining + action.count,
          matchesTotal: state.you.matchesTotal + action.count,
        },
        transactions: pushTxn(state, {
          label: `Extra matches (${action.count})`,
          amount: -cost,
          kind: "entry",
        }),
        notifications: pushNotif(state, {
          type: "payment",
          title: "Matches added",
          body: `${action.count} extra ranked matches are now available.`,
        }),
      };
    }

    case "START_MATCHMAKING_FOUND":
      return {
        ...state,
        activeMatch: { id: `m${Date.now()}`, opponent: action.opponent, foundAt: Date.now() },
      };

    case "CANCEL_MATCH":
      return { ...state, activeMatch: null };

    case "SUBMIT_RESULT": {
      if (!state.activeMatch) return state;
      const queueItem: AdminQueueItem = {
        id: state.activeMatch.id,
        player: state.you.username,
        opponent: state.activeMatch.opponent,
        score: action.score,
        submittedAt: "Just now",
        status: "Pending",
      };
      const historyItem: MatchRecord = {
        id: state.activeMatch.id,
        opponent: state.activeMatch.opponent,
        score: action.score,
        result: action.result,
        status: "Pending",
      };
      return {
        ...state,
        activeMatch: null,
        adminQueue: [queueItem, ...state.adminQueue],
        matchHistory: [historyItem, ...state.matchHistory],
        notifications: pushNotif(state, {
          type: "verified",
          title: "Result submitted",
          body: `Your ${action.score} vs ${queueItem.opponent} is pending verification.`,
        }),
      };
    }

    case "ADMIN_REVIEW": {
      const item = state.adminQueue.find((q) => q.id === action.queueId);
      if (!item) return state;
      const restQueue = state.adminQueue.filter((q) => q.id !== action.queueId);
      const matchHistory = state.matchHistory.map((m) =>
        m.id === action.queueId ? { ...m, status: action.outcome } : m,
      );

      if (action.outcome === "Rejected") {
        return {
          ...state,
          adminQueue: restQueue,
          matchHistory,
          notifications: pushNotif(state, {
            type: "verified",
            title: "Match rejected",
            body: `Your result vs ${item.opponent} was rejected. Please resubmit.`,
          }),
        };
      }

      const record = matchHistory.find((m) => m.id === action.queueId);
      const points = record?.result === "W" ? 3 : record?.result === "D" ? 1 : 0;
      const matchesRemaining = Math.max(0, state.you.matchesRemaining - 1);
      const newPoints = state.you.points + points;

      const group = recalcGroup(state.group, state.you.username, newPoints);
      const national = syncNationalPoints(state.national, state.you.username, newPoints);
      const newGroupRank = group.find((p) => p.username === state.you.username)?.rank ?? state.you.groupRank;

      return {
        ...state,
        adminQueue: restQueue,
        matchHistory,
        group,
        national,
        you: {
          ...state.you,
          points: newPoints,
          played: state.you.played + 1,
          wins: state.you.wins + (record?.result === "W" ? 1 : 0),
          losses: state.you.losses + (record?.result === "L" ? 1 : 0),
          goals: state.you.goals + (record ? Number(record.score.split("-")[0]) : 0),
          matchesRemaining,
          groupRank: newGroupRank,
        },
        notifications: pushNotif(state, {
          type: "verified",
          title: "Match verified",
          body: `Your ${item.score} vs ${item.opponent} was approved. +${points} pts.`,
        }),
      };
    }

    case "CREATE_LEAGUE":
      return {
        ...state,
        leagues: [action.league, ...state.leagues],
        notifications: pushNotif(state, {
          type: "announce",
          title: "League created",
          body: `${action.league.name} is live and open for entries.`,
        }),
      };

    case "JOIN_LEAGUE": {
      const league = state.leagues.find((l) => l.id === action.leagueId);
      if (!league) return state;
      return {
        ...state,
        leagues: state.leagues.map((l) => (l.id === action.leagueId ? { ...l, joined: true } : l)),
        you: { ...state.you, balance: state.you.balance - league.fee },
        transactions: pushTxn(state, {
          label: `${league.short} league entry`,
          amount: -league.fee,
          kind: "entry",
        }),
        notifications: pushNotif(state, {
          type: "payment",
          title: "League joined",
          body: `You're in for ${league.name}.`,
        }),
      };
    }

    case "REQUEST_WITHDRAWAL":
      return {
        ...state,
        you: { ...state.you, balance: state.you.balance - action.amount },
        transactions: pushTxn(state, {
          label: "Withdrawal to M-Pesa",
          amount: -action.amount,
          kind: "withdraw",
        }),
        notifications: pushNotif(state, {
          type: "payment",
          title: "Withdrawal requested",
          body: `KES ${action.amount} is on its way to your M-Pesa.`,
        }),
      };

    case "DEPOSIT":
      return {
        ...state,
        you: { ...state.you, balance: state.you.balance + action.amount },
        transactions: pushTxn(state, {
          label: "M-Pesa deposit",
          amount: action.amount,
          kind: "deposit",
        }),
      };

    case "SET_COMMISSION":
      return { ...state, commissionPercent: action.percent };

    case "SUSPEND_USER":
      return {
        ...state,
        adminUsers: state.adminUsers.map((u) =>
          u.id === action.userId ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" } : u,
        ),
      };

    case "MARK_NOTIFS_READ":
      return { ...state, notifications: state.notifications.map((n) => ({ ...n, read: true })) };

    default:
      return state;
  }
}

const StoreContext = createContext<{ state: State; dispatch: Dispatch<Action> } | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "HYDRATE", state: JSON.parse(raw) });
    } catch {
      // ignore corrupt local state
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useAppStore must be used within AppProvider");
  return ctx;
}
