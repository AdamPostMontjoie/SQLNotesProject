import React, {useEffect, useState} from 'react'
import { Card, Form, Button} from 'react-bootstrap'
import axios from 'axios'

const NoteCard = ({note,setDeletedNote}) => {
  const [inputText, setInputText] = useState("")
  const [comments,setComments] = useState([])
  
  useEffect(() => {
    if (note && note.comments) {
      setComments(note.comments);
    }
  }, [note]);



  async function deleteNote(){
    try {
      await axios.delete(`http://localhost:5001/notes/${note.note_id}`)
     setDeletedNote(true)
    } catch (error) {
      console.error(error)
    }
  }

  async function postComment(e){
    e.preventDefault()
    if(inputText.length > 0){
      try {
        const response = await axios.post(`http://localhost:5001/comments`, {
          note_id: note.note_id,
          comment_text: inputText
        });
        const newComment = response.data
        setInputText("")
        setComments(currentComments => [...currentComments, newComment]);
      } catch (error) {
        console.error(error)
      }
    } 
  }

  return (
    <div>
      <Card className="mb-2">
      <Card.Body className="d-flex justify-content-between align-items-center">
        <span>{note.description}</span>
        <Button onClick={deleteNote} variant="danger" size="sm">
          Delete
        </Button>
      </Card.Body>
      <Form onSubmit={postComment}>
        <Form.Group >
          <Form.Label className="text-white">Note</Form.Label>
          <Form.Control
            onChange={(e) => setInputText(e.target.value)}
            value={inputText}
            type="text"
            placeholder="Leave a comment"
          />
        </Form.Group>
        <Button variant="secondary" type="submit">
          Post Comment
        </Button>
      </Form>
      {comments.map((comment)=>(
        <p key={comment.comment_id}>{comment.comment_text}</p>
      ))}
      
    </Card>
    </div>
  )
}

export default NoteCard