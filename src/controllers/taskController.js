const knex = require('../config/db');

exports.createProject = async (req, res) => {
    // Safety check: Is req.body empty?
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: "Missing request body" });
    }

    // Safety check: Did authentication pass and add the user?
    if (!req.user || !req.user.userId) {
        return res.status(401).json({ error: "Unauthorized: User information missing" });
    }

    try {
        const { name } = req.body;
        const [project] = await knex('projects').insert({ 
            name, 
            owner_id: req.user.userId 
        }).returning('*');

        res.status(201).json(project);
    } catch (err) {
        console.error("Database error:", err); // Log the actual error
        res.status(500).json({ error: 'Failed to create project' });
    }
};

exports.getProjects = async (req, res) => {
    try {
        const projects = await knex('projects').where({ owner_id: req.user.userId });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch projects' });
    }
};

exports.createTask = async (req, res) => {
    const { projectId } = req.params; // Get ID from URL
    const { title, description, assigned_to } = req.body;

    try {
        // SECURITY CHECK: Verify the project belongs to the logged-in user
        const project = await knex('projects')
            .where({ id: projectId, owner_id: req.user.userId })
            .first();

        if (!project) {
            return res.status(403).json({ error: 'You do not own this project' });
        }

        const [task] = await knex('tasks').insert({
            title, 
            description, 
            project_id: projectId, // Use the ID from URL
            assigned_to
        }).returning('*');

        res.status(201).json(task);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).json({ error: 'Failed to create task' });
    }
};

exports.getTasksByProject = async (req, res) => {
    const { projectId } = req.params;
    try {
        // SECURITY CHECK: Verify project ownership before showing tasks
        const project = await knex('projects')
            .where({ id: projectId, owner_id: req.user.userId })
            .first();

        if (!project) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        const tasks = await knex('tasks').where({ project_id: projectId });
        res.json(tasks);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).json({ error: 'Failed to fetch tasks' });
    }
};
