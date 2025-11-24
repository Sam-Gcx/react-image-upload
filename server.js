// npm i cors express express-fileupload uuid
// npm i nodemon concurrently -D 

const express = require('express');
const fileupload = require('express-fileupload')
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');
const path = require('path');

//create web server

const app = express();
app.use(cors());
app.use(fileupload());

app.post("/upload", (req, res) => {
    if (!req.files || !req.files.file) {
        return res.status(400).json({
            error: 'No file upload',
        })
    }
    const file = req.files.file;
    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
        return res.status(400).json({
            error: 'File size is too big',
        })
    }
    const fileName = uuidv4() + path.extname(file.name)
    const upload_dir = `${__dirname}/client/public/uploads`;
    file.mv(`${upload_dir}/${fileName}`, (err) => {
        if (err) {
            return res.status(500).send(err)
        }
        res.json({
            fileName: fileName,
            filePath: `/uploads/${fileName}`
        })
    })
})

app.listen(80, () => console.log('server is running on http://localhost:80'))