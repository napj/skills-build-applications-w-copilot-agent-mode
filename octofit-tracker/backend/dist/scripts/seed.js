import { connectDatabase } from '../config/database.js';
import { ActivityModel } from '../models/activity.js';
import { LeaderboardModel } from '../models/leaderboard.js';
import { TeamModel } from '../models/team.js';
import { UserModel } from '../models/user.js';
import { WorkoutModel } from '../models/workout.js';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await connectDatabase();
        console.log('Connected to octofit_db');
        await Promise.all([
            UserModel.deleteMany({}),
            TeamModel.deleteMany({}),
            ActivityModel.deleteMany({}),
            LeaderboardModel.deleteMany({}),
            WorkoutModel.deleteMany({}),
        ]);
        const users = await UserModel.insertMany([
            { name: 'Ava Brooks', email: 'ava.brooks@example.com', teamName: 'Pulse Riders', goal: 'Improve endurance' },
            { name: 'Noah Patel', email: 'noah.patel@example.com', teamName: 'Iron Orbit', goal: 'Build strength' },
            { name: 'Mia Chen', email: 'mia.chen@example.com', teamName: 'Pulse Riders', goal: 'Train for a 10K' },
        ]);
        const teams = await TeamModel.insertMany([
            { name: 'Pulse Riders', captain: 'Ava Brooks', members: 14, points: 1820 },
            { name: 'Iron Orbit', captain: 'Noah Patel', members: 12, points: 1765 },
            { name: 'Core Crushers', captain: 'Sofia Diaz', members: 10, points: 1685 },
        ]);
        const activities = await ActivityModel.insertMany([
            { userName: users[0].name, activityType: 'Cycling', durationMinutes: 45, caloriesBurned: 520, completedAt: new Date('2026-07-12T07:15:00Z') },
            { userName: users[1].name, activityType: 'Strength Training', durationMinutes: 60, caloriesBurned: 610, completedAt: new Date('2026-07-13T18:30:00Z') },
            { userName: users[2].name, activityType: 'Run', durationMinutes: 35, caloriesBurned: 410, completedAt: new Date('2026-07-14T06:45:00Z') },
        ]);
        const leaderboard = await LeaderboardModel.insertMany([
            { rank: 1, teamName: teams[0].name, points: teams[0].points, weeklyChange: 120 },
            { rank: 2, teamName: teams[1].name, points: teams[1].points, weeklyChange: 95 },
            { rank: 3, teamName: teams[2].name, points: teams[2].points, weeklyChange: 80 },
        ]);
        const workouts = await WorkoutModel.insertMany([
            { name: 'Sunrise Sprint', focusArea: 'Cardio', difficulty: 'Intermediate', durationMinutes: 30, description: 'Intervals for building speed and stamina.' },
            { name: 'Core Forge', focusArea: 'Core', difficulty: 'Beginner', durationMinutes: 25, description: 'Low-impact core routine for stability and posture.' },
            { name: 'Power Circuit', focusArea: 'Full Body', difficulty: 'Advanced', durationMinutes: 40, description: 'Strength circuit with bodyweight and dumbbell movements.' },
        ]);
        console.log('Database seeding complete');
        console.log(`Seeded ${users.length} users, ${teams.length} teams, ${activities.length} activities, ${leaderboard.length} leaderboard entries, and ${workouts.length} workouts.`);
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
