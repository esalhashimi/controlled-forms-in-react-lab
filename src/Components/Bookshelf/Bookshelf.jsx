import { useState } from "react";

function Bookshelf(){

    const [books , setBooks] = useState({
        title:'',
        author:''
    })
    
    const [allBook , setAllBook] = useState([
        {title: "Fourth wing" , author: "Rebecca Yarros"},
        {title: "the Lion, the Witch and Wardrobe" , author: "C.S.Lewis"}
    ])


    function handleInputChange(event){
        setBooks({...books, [event.target.name]: event.target.value})

    }

    function handleSubmit(event){
        event.preventDefault()

        const newBook = {
            title: books.title,
            author: books.author,
        }

        setAllBook([...allBook , newBook])
        setBooks({
        title:'',
        author:''
    })
    }

    return(
    <div className="bookshelfDiv">
        <div className="formDiv">
            <h3>Add a Book</h3>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title </label>
                <input name="title" id="title" type="text" onChange={handleInputChange} value={books.title} />

                <br />

                <label htmlFor="author">Author </label>
                <input name="author" id="author" type="text" onChange={handleInputChange} value={books.author} />
                
                <br />
                <button>Create</button>

            </form>

            <h1>All Books</h1>
            {allBook.map((oneBook) =><div> Title: {oneBook.title}  Author: {oneBook.author}</div>)}

        </div>
        <div className="bookCardDiv">

        </div>

    </div>
    )
}

export default Bookshelf