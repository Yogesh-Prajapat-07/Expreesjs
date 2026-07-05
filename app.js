require('dotenv').config();
const express = require('express');

const app = express();

const port = 4000;

const githubData = {
"login": "Yogesh-Prajapat-07",
"id": 191597527,
"node_id": "U_kgDOC2uL1w",
"avatar_url": "https://avatars.githubusercontent.com/u/191597527?v=4",
"gravatar_id": "",
"url": "https://api.github.com/users/Yogesh-Prajapat-07",
"html_url": "https://github.com/Yogesh-Prajapat-07",
"followers_url": "https://api.github.com/users/Yogesh-Prajapat-07/followers",
"following_url": "https://api.github.com/users/Yogesh-Prajapat-07/following{/other_user}",
"gists_url": "https://api.github.com/users/Yogesh-Prajapat-07/gists{/gist_id}",
"starred_url": "https://api.github.com/users/Yogesh-Prajapat-07/starred{/owner}{/repo}",
"subscriptions_url": "https://api.github.com/users/Yogesh-Prajapat-07/subscriptions",
"organizations_url": "https://api.github.com/users/Yogesh-Prajapat-07/orgs",
"repos_url": "https://api.github.com/users/Yogesh-Prajapat-07/repos",
"events_url": "https://api.github.com/users/Yogesh-Prajapat-07/events{/privacy}",
"received_events_url": "https://api.github.com/users/Yogesh-Prajapat-07/received_events",
"type": "User",
"user_view_type": "public",
"site_admin": false,
"name": "Yogesh Prajapat",
"company": null,
"blog": "",
"location": null,
"email": null,
"hireable": null,
"bio": null,
"twitter_username": null,
"public_repos": 8,
"public_gists": 0,
"followers": 0,
"following": 0,
"created_at": "2024-12-13T13:28:24Z",
"updated_at": "2026-01-18T13:43:24Z"
}  

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/about', (req, res) =>{
    res.send('About Page'); 
})


app.get('/login', (req,res) => {
    res.send('<h1> Please Login and Continue </h1>');
})

app.get('/github', (req,res) => {
    res.json(githubData);
})

app.listen(process.env.PORT,() => {
    console.log(`Example app listening on port ${port}`);
});