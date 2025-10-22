const express = require("express")
const app = express()
const cors = require("cors")
const pool = require("./db")
const axios = require("axios")

app.use(cors())
app.use(express.json())

//ROUTES

//create note
app.post("/notes", async (req,res)=>{
    try{
        const {description} = req.body
        const new_note = await pool.query(
            "INSERT INTO note(description) VALUES($1)",
            [description]
        )
        res.json(new_note)
    } catch(err){
        console.error(err)
    }
})

//get all notes
app.get("/notes", async (req,res)=>{
    try{
        const all_notes = await pool.query(
            `
             SELECT
                note.note_id,
                note.description,
                COALESCE(
                    json_agg(
                        json_build_object('comment_id', comments.comment_id, 'comment_text', comments.comment_text)
                    ) FILTER (WHERE comments.comment_id IS NOT NULL),
                    '[]'
                ) AS comments
            FROM
                note
            LEFT JOIN
                comments ON note.note_id = comments.note_id
            GROUP BY
                note.note_id;
        `
        )
        res.json(all_notes.rows)
        console.log(all_notes.rows[1])
    } catch(err){
        console.error(err)
    }
})

//get one note
app.get("/notes/:id", async (req,res)=>{
    try{
        const {id} = req.params
        const note = await pool.query(
            "SELECT * FROM note WHERE note_id = $1", 
            [id]
        )
        res.json(note.rows[0])
    } catch(err){
        console.error(err)
         res.status(500).json("Server Error");
    }
})

//update note text 
app.patch("/notes/:id", async (req, res)=>{
    try {
        const {id} = req.params
        const {description} = req.body
        const patch_note = await pool.query(
            "UPDATE note SET description = $1 WHERE note_id = $2",
            [description,id]
        )
        res.status(200).send()
    } catch (error) {
        console.error(error)
         res.status(500).json("Server Error");
    }
})
//delete note
app.delete("/notes/:id", async (req, res)=>{
    try {
        const {id} = req.params
        const delete_note = await pool.query(`DELETE FROM note WHERE note_id = $1 `,[id])
        res.status(204).send()
    } catch (error) {
         res.status(500).json("Server Error");
        console.error(error)
    }
})

//get all comments on a post

//post comment
app.post("/comments", async (req, res)=>{
    try {
        const { note_id, comment_text } = req.body;
        const new_comment = await pool.query("INSERT INTO comments (comment_text,note_id) VALUES($1,$2) RETURNING *",
            [comment_text,note_id]
        )
        res.json(new_comment.rows[0]);
    } catch (error) {
         res.status(500).json("Server Error");
        console.error(error)
    }
})

app.post("/notes_sentiment", async (req,res)=>{
    try {
        const positive = req.body.positive
        const all_notes = await pool.query(
            `
             SELECT
                note.note_id,
                note.description
            FROM
                note
        `
        )
        let ranked_notes;
        if(positive) {
            ranked_notes = await axios.post("http://localhost:5000/notes_sentiment1",all_notes.rows)
        } else {
            ranked_notes = await axios.post("http://localhost:5000/notes_sentiment0",all_notes.rows)
        }
        res.status(200).json(ranked_notes.data)
    } catch (error) {
         res.status(500).json(`Server Error : ${error}`);
    }
    
})

app.post("/comments_sentiment", async (req, res)=>{
    try {
        const positive = req.body.positive
        const all_comments= await pool.query(
            `
             SELECT
               *
            FROM
                comments
            WHERE 
                note_id = $1
        `,[req.body.note_id]
        )
        let ranked_comments;
        if(positive) {
            ranked_comments = await axios.post("http://localhost:5000/comments_sentiment1",all_comments.rows)
        } else {
            ranked_comments = await axios.post("http://localhost:5000/comments_sentiment0",all_comments.rows)
        }
        res.status(200).json(ranked_comments.data)
    } catch (error) {
        res.status(500).json(`Server Error : ${error}`);
    }
})

app.listen(5001,()=>{
    console.log("server started on port 5001")
})