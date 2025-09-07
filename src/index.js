import express from 'express';

const PORT = 4000;
const app = express();

app.get("/", (req, res) => {
 res.send("Hello this is the / route of the `bakcend application");
});


app.get("/something", (req, res) => {
res.send("This is the something route of the application");
});

app.listen(PORT, () => {
  console.log(`Server is listening on PORT:- ${PORT}`);
});
