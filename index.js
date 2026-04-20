require ('dotenv').config();

const express = require('express');
const app = express();
const PORT = 3000;


const githubData = {
  "login": "kshitij-RGB",
  "id": 124508108,
  "node_id": "U_kgDOB2vXzA",
  "avatar_url": "https://avatars.githubusercontent.com/u/124508108?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/kshitij-RGB",
  "html_url": "https://github.com/kshitij-RGB",
  "followers_url": "https://api.github.com/users/kshitij-RGB/followers",
  "following_url": "https://api.github.com/users/kshitij-RGB/following{/other_user}",
  "gists_url": "https://api.github.com/users/kshitij-RGB/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/kshitij-RGB/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/kshitij-RGB/subscriptions",
  "organizations_url": "https://api.github.com/users/kshitij-RGB/orgs",
  "repos_url": "https://api.github.com/users/kshitij-RGB/repos",
  "events_url": "https://api.github.com/users/kshitij-RGB/events{/privacy}",
  "received_events_url": "https://api.github.com/users/kshitij-RGB/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Kshitij Saxena",
  "company": null,
  "blog": "",
  "location": "Indore",
  "email": null,
  "hireable": null,
  "bio": "👨‍💻 Kshitij Saxena | AIR 2292 GATE CS 2K26 | Fourth-year BTech (IT) Student \r\n⚽ Football enthusiast",
  "twitter_username": null,
  "public_repos": 7,
  "public_gists": 0,
  "followers": 1,
  "following": 3,
  "created_at": "2023-02-05T13:42:15Z",
  "updated_at": "2026-04-04T15:52:25Z"
};

app.get('/', (req, res) => {
    res.send('Hello, World!');
});


app.get('/login', (req,res) => {
    res.send('<h1>This is the login page</h1>');
});

app.get('/github', (req,res) => {
    res.json(githubData);
});

app.get('/linkedin', (req,res) => {
    res.send('<h1>This is the LinkedIn page : <a href="https://www.linkedin.com/in/kshitijsaxena12/" target="_blank">LinkedIn Profile</a></h1>');
});


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});