// src/middlewares/adminMiddleware.js
const userModel = require("../models/userModel.js");

//////////////////////////////////////////////////////
// MIDDLEWARE FUNCTION FOR CHECKING ADMIN PRIVILEGES
//////////////////////////////////////////////////////
module.exports.checkAdminPrivileges = (req, res, next) => {
    const userId = res.locals.userId;

    if (!userId) {
        return res.status(401).json({ 
            message: "Authentication required" 
        });
    }

    const callback = (error, results) => {
        if (error) {
            console.error("Error checking admin privileges:", error);
            return res.status(500).json({ 
                message: "Error checking admin privileges" 
            });
        }

        if (results.length === 0) {
            return res.status(404).json({ 
                message: "User not found" 
            });
        }

        const user = results[0];
        
        // check if the user is admin
        if (!user.is_admin) {
            return res.status(403).json({ 
                message: "Access denied. Admin privileges required." 
            });
        }

        // if user is admin, proceed
        res.locals.isAdmin = true;
        next();
    };

    userModel.selectById({ id: userId }, callback);
};