const express = require("express");


const app = express();

const jwt = require("jsonwebtoken");


app.use(express.json());

const PORT = 3000;


const notes = [];

const users = [];

app.post("/signin", (req, res)=>{

    const username = req.body.username;

    const password = req.body.password;

    const userExists = users.find(user => user.username === username && user.password === password);

    if(!userExists){


        res.status(403).json({

            msg: "Invalid credentials"
        })

        return;


    }

    // res.json({

    //     msg: "Successful sign in"
    // })

    const token = jwt.sign({
        username: username
    }, "user1234")


    res.json({

        token: token
    })

})


app.post("/signup", (req, res)=>{

    const username = req.body.username;

    const password = req.body.password;

    const userExists = users.find(user => user.username === username);

    if(userExists){

        return res.status(403).json({

            msg: "User with this username already exists"
        })
    }


    users.push({

        username: username,

        password: password
    })

    res.json({

        msg: "User account created successfully"
    })
})

app.get("/users", (req, res)=>{


    res.json({

        users: users
    })
})

app.get("/notes", (req, res)=>{


    const token = req.headers.token;

    if(!token){

        res.status(403).json({

            msg: "You are not signed in"
        })

        return;
    }


    const decoded = jwt.verify(token, "user1234");

    const username = decoded.username;

    console.log(username);
    

    if(!username){

        res.status(403).json({

            msg: "Malformed Token"
        })

        return;
    }

    const userNotes = notes.filter(note => note.username ===username);

    console.log(userNotes);
    


    

    // res.json({

    //    notes: notes
    // })


    res.json({

        notes: userNotes
    })
})


app.post("/notes", (req, res)=>{



    const token = req.headers.token;


    if(!token){

        res.status(403).json({

            msg: "You are not logged in"
        })

        return;
    }

    const decoded = jwt.verify(token, "user1234");

    const username  = decoded.username;

    if(!username){

        res.status(403).json({

            msg: "Malformed Token"
        })

        return;
    }

    const note = req.body.note;

    notes.push({

        note: note,

        username: username
    });

    res.json({

        msg: "Done!"
    })
})


app.get("/", (req, res)=>{

    res.sendFile("D:\\aa-2025-web-dev\\14-notes-frontend\\index.html");
})

app.get("/signup", (req, res)=>{

    res.sendFile("D:\\aa-2025-web-dev\\14-notes-frontend\\signup.html");
})

app.get("/signin", (req, res)=>{

    res.sendFile("D:\\aa-2025-web-dev\\14-notes-frontend\\signin.html");
})



app.listen(PORT, ()=>{

    console.log(`Server is running on http://localhost:${PORT}`)
})