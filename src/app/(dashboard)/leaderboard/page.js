'use client';

/**
 * Leaderboard Page
 * SOC analyst rankings and achievements
 */

import { useState } from 'react';
import {
    Trophy,
    Medal,
    Star,
    TrendingUp,
    TrendingDown,
    Minus,
    Target,
    Clock,
    Award,
    Crown
} from 'lucide-react';
import styles from './leaderboard.module.css';

const mockLeaderboard = [
    { rank: 1, username: 'CyberHawk', avatar: 'C', score: 15420, scenarios: 89, accuracy: 96, avgTime: '4m 32s', streak: 15, trend: 'up', badges: ['Elite', 'Perfect Week'] },
    { rank: 2, username: 'ThreatHunter99', avatar: 'T', score: 14850, scenarios: 82, accuracy: 94, avgTime: '5m 10s', streak: 12, trend: 'up', badges: ['Expert'] },
    { rank: 3, username: 'SecurityNinja', avatar: 'S', score: 13200, scenarios: 76, accuracy: 92, avgTime: '4m 55s', streak: 8, trend: 'same', badges: ['Expert'] },
    { rank: 4, username: 'IR_Master', avatar: 'I', score: 12100, scenarios: 71, accuracy: 91, avgTime: '5m 45s', streak: 5, trend: 'down', badges: ['Analyst'] },
    { rank: 5, username: 'MalwareSlayer', avatar: 'M', score: 11500, scenarios: 68, accuracy: 89, avgTime: '6m 02s', streak: 7, trend: 'up', badges: ['Analyst'] },
    { rank: 6, username: 'PhishFinder', avatar: 'P', score: 10800, scenarios: 65, accuracy: 88, avgTime: '5m 30s', streak: 3, trend: 'same', badges: ['Analyst'] },
    { rank: 7, username: 'AlertAce', avatar: 'A', score: 9500, scenarios: 58, accuracy: 85, avgTime: '6m 20s', streak: 4, trend: 'up', badges: ['Rising Star'] },
    { rank: 8, username: 'LogLord', avatar: 'L', score: 8900, scenarios: 54, accuracy: 84, avgTime: '6m 45s', streak: 2, trend: 'down', badges: ['Rising Star'] },
    { rank: 9, username: 'NetWatcher', avatar: 'N', score: 7800, scenarios: 48, accuracy: 82, avgTime: '7m 10s', streak: 1, trend: 'same', badges: ['Rookie'] },
    { rank: 10, username: 'ByteDefender', avatar: 'B', score: 6500, scenarios: 42, accuracy: 80, avgTime: '7m 30s', streak: 0, trend: 'up', badges: ['Rookie'] },
];

const myStats = {
    rank: 4,
    username: 'IR_Master',
    score: 12100,
    scenarios: 71,
    accuracy: 91,
    avgTime: '5m 45s',
    streak: 5,
};

const getTrendIcon = (trend) => {
    switch (trend) {
        case 'up': return <TrendingUp size={14} style={{ color: '#00ff88' }} />;
        case 'down': return <TrendingDown size={14} style={{ color: '#ff3366' }} />;
        default: return <Minus size={14} style={{ color: '#6b7280' }} />;
    }
};

const getRankStyle = (rank) => {
    if (rank === 1) return styles.gold;
    if (rank === 2) return styles.silver;
    if (rank === 3) return styles.bronze;
    return '';
};

const getBadgeColor = (badge) => {
    switch (badge) {
        case 'Elite': return '#ff3366';
        case 'Perfect Week': return '#00d4ff';
        case 'Expert': return '#8b5cf6';
        case 'Analyst': return '#00ff88';
        case 'Rising Star': return '#ffd700';
        default: return '#6b7280';
    }
};

export default function LeaderboardPage() {
    const [timeFilter, setTimeFilter] = useState('weekly');

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <h1>Leaderboard</h1>
                    <p>SOC analyst rankings and achievements</p>
                </div>
                <div className={styles.timeFilter}>
                    <button
                        className={`${styles.filterBtn} ${timeFilter === 'daily' ? styles.active : ''}`}
                        onClick={() => setTimeFilter('daily')}
                    >
                        Daily
                    </button>
                    <button
                        className={`${styles.filterBtn} ${timeFilter === 'weekly' ? styles.active : ''}`}
                        onClick={() => setTimeFilter('weekly')}
                    >
                        Weekly
                    </button>
                    <button
                        className={`${styles.filterBtn} ${timeFilter === 'alltime' ? styles.active : ''}`}
                        onClick={() => setTimeFilter('alltime')}
                    >
                        All Time
                    </button>
                </div>
            </header>

            {/* My Stats Card */}
            <div className={styles.myStatsCard}>
                <div className={styles.myRank}>
                    <span className={styles.rankNumber}>#{myStats.rank}</span>
                    <span className={styles.rankLabel}>Your Rank</span>
                </div>
                <div className={styles.myStatsGrid}>
                    <div className={styles.myStat}>
                        <Trophy size={20} style={{ color: '#ffd700' }} />
                        <span className={styles.myStatValue}>{myStats.score.toLocaleString()}</span>
                        <span className={styles.myStatLabel}>Score</span>
                    </div>
                    <div className={styles.myStat}>
                        <Target size={20} style={{ color: '#00d4ff' }} />
                        <span className={styles.myStatValue}>{myStats.scenarios}</span>
                        <span className={styles.myStatLabel}>Scenarios</span>
                    </div>
                    <div className={styles.myStat}>
                        <Award size={20} style={{ color: '#00ff88' }} />
                        <span className={styles.myStatValue}>{myStats.accuracy}%</span>
                        <span className={styles.myStatLabel}>Accuracy</span>
                    </div>
                    <div className={styles.myStat}>
                        <Clock size={20} style={{ color: '#8b5cf6' }} />
                        <span className={styles.myStatValue}>{myStats.avgTime}</span>
                        <span className={styles.myStatLabel}>Avg Time</span>
                    </div>
                </div>
            </div>

            {/* Top 3 Podium */}
            <div className={styles.podium}>
                {/* 2nd Place */}
                <div className={styles.podiumItem + ' ' + styles.second}>
                    <div className={styles.podiumAvatar + ' ' + styles.silver}>
                        {mockLeaderboard[1].avatar}
                    </div>
                    <div className={styles.podiumRank}>
                        <Medal size={20} />
                        2nd
                    </div>
                    <span className={styles.podiumName}>{mockLeaderboard[1].username}</span>
                    <span className={styles.podiumScore}>{mockLeaderboard[1].score.toLocaleString()}</span>
                </div>

                {/* 1st Place */}
                <div className={styles.podiumItem + ' ' + styles.first}>
                    <Crown className={styles.crown} size={28} />
                    <div className={styles.podiumAvatar + ' ' + styles.gold}>
                        {mockLeaderboard[0].avatar}
                    </div>
                    <div className={styles.podiumRank}>
                        <Trophy size={20} />
                        1st
                    </div>
                    <span className={styles.podiumName}>{mockLeaderboard[0].username}</span>
                    <span className={styles.podiumScore}>{mockLeaderboard[0].score.toLocaleString()}</span>
                </div>

                {/* 3rd Place */}
                <div className={styles.podiumItem + ' ' + styles.third}>
                    <div className={styles.podiumAvatar + ' ' + styles.bronze}>
                        {mockLeaderboard[2].avatar}
                    </div>
                    <div className={styles.podiumRank}>
                        <Medal size={20} />
                        3rd
                    </div>
                    <span className={styles.podiumName}>{mockLeaderboard[2].username}</span>
                    <span className={styles.podiumScore}>{mockLeaderboard[2].score.toLocaleString()}</span>
                </div>
            </div>

            {/* Rankings Table */}
            <div className={styles.rankingsTable}>
                <div className={styles.tableHeader}>
                    <span className={styles.colRank}>Rank</span>
                    <span className={styles.colUser}>User</span>
                    <span className={styles.colScore}>Score</span>
                    <span className={styles.colScenarios}>Scenarios</span>
                    <span className={styles.colAccuracy}>Accuracy</span>
                    <span className={styles.colTime}>Avg Time</span>
                    <span className={styles.colStreak}>Streak</span>
                    <span className={styles.colBadges}>Badges</span>
                </div>

                {mockLeaderboard.map((user) => (
                    <div key={user.rank} className={`${styles.tableRow} ${getRankStyle(user.rank)}`}>
                        <span className={styles.colRank}>
                            <span className={styles.rankBadge}>{user.rank}</span>
                            {getTrendIcon(user.trend)}
                        </span>
                        <span className={styles.colUser}>
                            <div className={styles.userAvatar}>{user.avatar}</div>
                            <span>{user.username}</span>
                        </span>
                        <span className={styles.colScore}>{user.score.toLocaleString()}</span>
                        <span className={styles.colScenarios}>{user.scenarios}</span>
                        <span className={styles.colAccuracy}>{user.accuracy}%</span>
                        <span className={styles.colTime}>{user.avgTime}</span>
                        <span className={styles.colStreak}>
                            {user.streak > 0 && <Star size={12} style={{ color: '#ffd700' }} />}
                            {user.streak}
                        </span>
                        <span className={styles.colBadges}>
                            {user.badges.slice(0, 2).map((badge, i) => (
                                <span key={i} className={styles.badge} style={{ background: `${getBadgeColor(badge)}20`, color: getBadgeColor(badge) }}>
                                    {badge}
                                </span>
                            ))}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
