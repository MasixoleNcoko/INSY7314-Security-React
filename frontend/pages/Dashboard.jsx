import { use, useEffect, useState } from "react";

import{
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} from '../Services/ApiService';

// Every page needs to return default function, so it'll be called elsewhere
export default function Dashboard(){
    const [books, setBooks] = useState([]);
    const [selectedBookId, setSelectedBookId] = useState('');
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        isbn: '',
        edition: 0,
    });
    // form data for updating existing book
    const [updateData, setUpdateData] = useState({
        title: '',
        author: '',
        isbn: '',
        edition: 0
    });

    const fetchBooks = async () => {
        // and update our books variable with response data
        const res = await getAllBooks();
        setBooks(resizeBy.data);
    }

    useEffect(() => {
        // fetching all books
        fetchBooks();
    }, []);

    // method to handle delete
    const handleDelete = async (id) => {
        // prompt user to check their sure
        if(window.confirm('Are you sure? I mean are you really sure? Like really, really, REALLY sure?')){
            // if yes delete using id
            await deleteBook(id);
            // update cached book array
            fetchBooks();
        }
    }

    // method will handle when input happens in form element
    const handleInputChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    }

    // method handles submit button being pressed
    const handleSubmit = async (e) => {
        // prevent button from being pressed automatically
        e.preventDefault();
        // call API method
        await createBook(formData);
        alert('Book created, Yeah!');
        // reset form
        setFormData({title: '', author: '', isbn: '', edition: 0});
        // refresh list of books
        fetchBooks();
    }

    // clear when reset button is clicked
    const handleReset = () => {
        setFormData({title: '', author: '', isbn: '', edition: 0});
    }

    const handleSelectItem = async (e) => {
        const _id = e.target.value
        setSelectedBookId(_id)
        if(_id){
            const res = await getBookById(_id)
        }
    }

    return(
        <div>
            <h1>Dashboard Page</h1>
        <div>
        <h3>All books</h3>
        <table border="1">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>ISBN</th>
                    <th>Edition</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {books.length == 0 && (
                    <tr><td colspan="4">No books available.</td></tr>
                )}
                {books.map((book) => (
                    <tr key={book.id}>
                        <td>{book.title}</td>
                        <td>{book.author}</td>
                        <td>{book.isbn}</td>
                        <td>{book.edition}</td>
                        <td>
                            <button onClick={() => {}}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        
        <h3>Add New Book</h3>
        {/* Form Element allowing us to collect multiple peices of info about same thing*/}
        <form onSubmit={() => {}}>
            {/*Use INPUT element to gather input*/}
            <input
            type="text"
            name="title"
            placeholder="Book title"
            value={formData.title}
            onChange={handleInputChange}
            required
            />
            <br/>
            <input
            type="text"
            name="author"
            placeholder="Book author"
            value={formData.author}
            onChange={handleInputChange}
            required
            />
            <br/>
            <input
            type="text"
            name="isbn"
            placeholder="Book ISBN"
            value={formData.isbn}
            onChange={handleInputChange}
            required
            />
            <br/>
            <input
            type="number"
            name="edition"
            placeholder="Book Edition"
            value={formData.edition}
            onChange={handleInputChange}
            required
            />
            <br/>
            <button type="submit">Submit</button>
            <br/>
            <button type="reset" onClick={handleReset}>Clear</button> 
        </form>
        </div>
        <div>
            <h3>Work with a single Book</h3>
            <label>Select book you'd like to work with: </label>
            <select value={selectedBookId} onChange={() => {}}>
                <option value=''>--Select Book--</option>
                {/* iterate through each book in list*/}
                {books.map(book => (
                    /* use _id to reference book (in API)*/
                    <option key={book._id} value={book._id}>{book.title}</option>
                ))}
            </select>
        </div>
        <form onSubmit={() => {}}>
            <input
            type="text"
            name="title"
            placeholder="Book title"
            value={updateData.title}
            onChange={handleUpdateInputChange}
            required
            />
            <br/>
            <input
            type="text"
            name="author"
            placeholder="Book author"
            value={updateData.author}
            onChange={handleUpdateInputChange}
            required
            />
            <br/>
            <input
            type="text"
            name="isbn"
            placeholder="Book ISBN"
            value={updateData.isbn}
            onChange={handleUpdateInputChange}
            required
            />
            <br/>
            <input
            type="text"
            name="edition"
            placeholder="Book Edition"
            value={updateData.edition}
            onChange={handleUpdateInputChange}
            required
            />
            <br/>
        </form>
        </div>
    );
};