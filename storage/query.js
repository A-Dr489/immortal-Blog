const pool = require("./pool.js");

async function checkUsernameExist(username) {
    const { rows } = await pool.query("SELECT username FROM users WHERE LOWER(username) = LOWER($1)", [username]);
    if(rows.length > 0) {
        return true;
    } else {
        return false;
    }
}

async function checkEmailExist(email) {
    const { rows } = await pool.query("SELECT email FROM users WHERE LOWER(email) = LOWER($1)", [email]);
    if(rows.length > 0) {
        return true;
    } else {
        return false;
    }
}

async function addUser(username, email, password) {
    const { rows } = await pool.query("INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email", [username, email, password]);
    return rows[0];
}

async function getUserByEmail(email) {
    const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    return rows;
}

async function addRefreshToken(userid, token, expire) {
    await pool.query("INSERT INTO refreshtokens (userid, token, expireat) VALUES ($1, $2, $3)", [userid, token, expire]);
}

async function checkForRefreshToken(token, userid) {
    const { rows } = await pool.query("SELECT * FROM refreshtokens WHERE token = $1 AND userid = $2", [token, userid]);
    return rows;
}

async function deleteRefreshToken(token) {
    await pool.query("DELETE FROM refreshtokens WHERE token = $1", [token]);
}

async function getUserById(id) {
    const { rows } = await pool.query("SELECT username, email FROM users WHERE id = $1", [id]);
    return rows;
}

async function getPostsByUserId(id) {
    const { rows } = await pool.query("SELECT * FROM posts WHERE userid = $1", [id]);
    return rows;
}

async function addPost(userid, title, body) {
    await pool.query("INSERT INTO posts (userid, title, body) VALUES ($1, $2, $3)", [userid, title, body]);
}

async function getPosts() {
    const { rows } = await pool.query("SELECT * FROM posts");
    return rows;
}

async function deletePost(postid, userid) {
    const { rows } = await pool.query("DELETE FROM posts WHERE postid = $1 AND userid = $2 RETURNING postid", [postid, userid]);
    return rows;
}

async function getPostById(postid) {
    const { rows } = await pool.query("SELECT * FROM posts WHERE postid = $1", [postid]);
    return rows;
}

async function getCommentsByPostid(postid) {
    const { rows } = await pool.query("SELECT u.username, u.email, c.commentid, c.body, c.createdat FROM users AS u JOIN comments AS c ON u.id = c.userid WHERE c.postid = $1", [postid]);
    return rows;
}

async function addComment(userid, postid, body) {
    await pool.query("INSERT INTO comments (userid, postid, body) VALUES ($1, $2, $3)", [userid, postid, body]);
}

module.exports = {
    checkUsernameExist,
    checkEmailExist,
    addUser,
    getUserByEmail,
    addRefreshToken,
    checkForRefreshToken,
    deleteRefreshToken,
    getUserById,
    getPostsByUserId,
    addPost,
    getPosts,
    deletePost,
    getPostById,
    getCommentsByPostid,
    addComment
}