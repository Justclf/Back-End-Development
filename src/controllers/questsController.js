const model = require("../models/questsModel.js");
const gameUserModel = require("../models/GameUsersModel.js")

// get all the quest
module.exports.GetAllQuest = (req, res, next) => {
    const userId = res.locals.userId;
    
    if (!userId) {
        return res.status(200).json([]);
    }

    const gameUserModel = require("../models/GameUsersModel.js");
    
    const callbackgetgameuser = (error, results) => {
        if (error) {
            console.error("Error getting gameuser:", error);
            return res.status(500).json(error);
        }
        
        if (results.length === 0) {
            return res.status(404).json({ message: "Game user not found" });
        }

        const gameUserId = results[0].id;

        // Get available quests for this user
        const callback = (error, results) => {
            if (error) {
                console.error("Error GetAllQuest:", error);
                return res.status(500).json(error);
            }
            res.status(200).json(results);
        }

        model.selectAvailableForUser({ gameuser_id: gameUserId }, callback);
    };

    gameUserModel.selectByUserId({ user_id: userId }, callbackgetgameuser);
}

// create quest
module.exports.CreateQuest = (req, res, next) => {
    if(!req.body.questTitle || !req.body.questDescription || !req.body.questDifficulty)
    {
        res.status(400).json({message: "Missing required fields"});
        return;
    }

    const userId = res.locals.userId;
    const xpCost = parseInt(req.body.questXP) || 1

    // Get the gameusers data to check the XP
    const callbackCheckXP = (error, results) => {
        if (error) {
            console.error("Error getting user data:" , error);
            return res.status(500).json(error);
        }

        if (results.length === 0) {
            return res.status(404).json({message: "Game user not found"});
        }

        const currentXP = results[0].XP;
        if (currentXP < xpCost) {
            return res.status(400).json({message: `Insufficient XP. You have ${currentXP} XP`})
        }
        
        const data = {
            title: req.body.questTitle,
            description: req.body.questDescription,
            xp_reward: req.body.questXP,
            recommended_rank: req.body.questDifficulty,
        }

        // create quest first, then deduct xp
        const callbackCreateQuest = (error2, results2) => {
            if (error2) {
                console.error("Error creating quest:", error2);
                if (error2.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({ error: "Quest already exists" });
                }
                return res.status(500).json(error2);
            }

            // Right after quest is created, deduct the xp
            const callbackDeductXP = (error3, results3) => {
                if (error3) {
                    console.error("Error deducting XP:", error3);
                    return res.status(500).json({message: "Quest created but failed to deduct XP. Please try again"})
                }
                console.log("XP deducted.", results3)
                const newXP = currentXP - xpCost;
                res.status(201).json({
                    id: results2.insertId,
                    title: data.title,
                    description: data.description,
                    xp_reward: data.xp_reward,
                    difficulty: data.recommended_rank,
                    newXP: newXP,
                    message: "Quest created successfully"
                });
            };
            model.deductUserXP({user_id: userId, xp_amount: xpCost}, callbackDeductXP);
        };
        model.insertQuest(data, callbackCreateQuest);
    };
    gameUserModel.selectByUserId({user_id: userId}, callbackCheckXP);
};


// accept the quest
module.exports.AcceptQuest = (req, res, next) =>
{
    const data = {
        id: req.params.questId,
        user_id: res.locals.userId
    }

    const callbackgetgameuser = (error, results) => {
        if (error) {
            console.error("Error getting gameuser:", error);
            return res.status(500).json(error);
        }
        
        if (results.length === 0) {
            return res.status(404).json({ message: "Game user not found" });
        }

        const gameUserId = results[0].id;
        const questData = {
            id: data.id,
            user_id: gameUserId
        };

        const callback = (error, results) => {
            if (error) {
                console.error("Error AcceptQuest:", error);
                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({ message: "Quest already started" });
                } else {
                    return res.status(500).json(error);
                }
            }
            res.status(200).json({
                message: "Quest accepted successfully",
                quest_id: questData.id,
                user_id: questData.user_id
            });
        }
        
        model.StartingQuest(questData, callback);
    };
    gameUserModel.selectByUserId({ user_id: data.user_id }, callbackgetgameuser);
}


// Get the profile to show information
module.exports.GetUserProfile = (req, res, next) => {
    const userId = res.locals.userId; 

    const userModel = require("../models/userModel.js");
    
    const callbackUser = (error, userResults) => {
        if (error) {
            console.error("Error GetUserProfile - User:", error);
            return res.status(500).json(error);
        }

        if (userResults.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        const userData = userResults[0];
        const callback = (error, results) => {
            if (error) {
                console.error("Error GetUserProfile - GameUser:", error);
                return res.status(500).json(error);
            }

            if (results.length === 0) {
                return res.status(404).json({ message: "Game user not found" });
            }

            const gameUser = results[0];
            res.status(200).json({
                username: gameUser.username,
                xp: gameUser.XP,
                rank: gameUser.user_rank,
                reputation: gameUser.reputation,
                is_admin: userData.is_admin
            });
        }

        gameUserModel.selectByUserId({ user_id: userId }, callback);
    };

    userModel.selectById({ id: userId }, callbackUser);
}
