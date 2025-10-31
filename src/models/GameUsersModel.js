const pool = require('../services/db');


module.exports.insertSingle = (data, callback) =>
{
    const SQLSTATMENT = `
    INSERT INTO gameuser (user_id, username)
    VALUES (?, ?);
    `;
  const VALUES = [data.user_id, data.username];

  pool.query(SQLSTATMENT, VALUES, callback);
}


module.exports.selectAll = (callback) =>
{
    const SQLSTATMENT = `
    SELECT g.id, g.user_id, g.username, g.XP, g.user_rank, u.reputation
    FROM gameuser g
    JOIN User u ON g.user_id = u.id;
    `;

pool.query(SQLSTATMENT, callback);
}


module.exports.selectById = (data, callback) =>
{
    const SQLSTATMENT = `
    SELECT g.id, g.user_id, g.username, g.XP, g.user_rank, u.reputation
    FROM gameuser g
    JOIN User u ON g.user_id = u.id
    WHERE g.id = ?;
    `;
const VALUES = [data.id];

pool.query(SQLSTATMENT, VALUES, callback);
}

// get user by user_id (for profile)
module.exports.selectByUserId = (data, callback) => {
    const SQLSTATMENT = `
    SELECT g.id, g.user_id, g.username, g.XP, g.user_rank, u.reputation
    FROM gameuser g
    JOIN User u ON g.user_id = u.id
    WHERE g.user_id = ?;
    `;
const VALUES = [data.user_id];
pool.query(SQLSTATMENT, VALUES, callback);
}


