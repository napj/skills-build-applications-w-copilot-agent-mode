import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { connectDatabase } from './config/database.js';
import { ActivityModel } from './models/activity.js';
import { LeaderboardModel } from './models/leaderboard.js';
import { TeamModel } from './models/team.js';
import { UserModel } from './models/user.js';
import { WorkoutModel } from './models/workout.js';
dotenv.config();
const app = express();
const port = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
const apiResources = [
    'users',
    'teams',
    'activities',
    'leaderboard',
    'workouts',
];
app.use(cors());
app.use(express.json());
app.get('/api/health', (_request, response) => {
    response.json({ status: 'ok' });
});
app.get('/api', (_request, response) => {
    response.json({
        baseUrl,
        resources: apiResources.map((resource) => `/api/${resource}/`),
    });
});
apiResources.forEach((resource) => {
    app.get(`/api/${resource}/`, (_request, response) => {
        response.json({
            resource,
            baseUrl,
            endpoint: `/api/${resource}/`,
            status: 'ready',
        });
    });
});
app.get('/api/users/', async (_request, response) => {
    const users = await UserModel.find().sort({ createdAt: -1 }).lean();
    response.json({ baseUrl, count: users.length, users });
});
app.get('/api/teams/', async (_request, response) => {
    const teams = await TeamModel.find().sort({ points: -1, createdAt: -1 }).lean();
    response.json({ baseUrl, count: teams.length, teams });
});
app.get('/api/activities/', async (_request, response) => {
    const activities = await ActivityModel.find().sort({ completedAt: -1 }).lean();
    response.json({ baseUrl, count: activities.length, activities });
});
app.get('/api/leaderboard/', async (_request, response) => {
    const leaderboard = await LeaderboardModel.find().sort({ rank: 1 }).lean();
    response.json({ baseUrl, count: leaderboard.length, leaderboard });
});
app.get('/api/workouts/', async (_request, response) => {
    const workouts = await WorkoutModel.find().sort({ createdAt: -1 }).lean();
    response.json({ baseUrl, count: workouts.length, workouts });
});
async function startServer() {
    await connectDatabase();
    app.listen(port, () => {
        console.log(`Backend listening on port ${port}`);
    });
}
startServer().catch((error) => {
    console.error('Failed to start backend:', error);
    process.exit(1);
});
