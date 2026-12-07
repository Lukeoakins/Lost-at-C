const Activity = require("../models/Activity");

async function getAllActivities(req, res) {

    try {

        const activities = await Activity.getAllActivities();

        return res.status(200).json({ activities });

    } catch (error) {

        console.error("Error getting activities:", error);

        return res.status(500).json({
            error: "Error retrieving activities"
        });

    }
}

async function getActivityById(req, res) {

    try {

        const { activityId } = req.params;

        if (!activityId || isNaN(Number(activityId))) {
            return res.status(400).json({
                error: "A valid activity ID is required"
            });
        }

        const activities = await Activity.getActivityById(activityId);

        if (!activities || activities.length === 0) {
            return res.status(404).json({
                error: "Activity not found"
            });
        }

        return res.status(200).json({ activity: activities[0] });

    } catch (error) {

        console.error("Error getting activity:", error);

        return res.status(500).json({
            error: "Error retrieving activity"
        });

    }
}

module.exports = {
    getAllActivities,
    getActivityById
};