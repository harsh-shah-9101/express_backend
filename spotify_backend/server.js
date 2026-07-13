require('dotenv').config();
const connectDB = require('./src/db/db');
const app = require('./src/app');
const authRoute = require('./src/routes/auth.route');

const PORT = process.env.PORT || 3000;
connectDB();
app.listen(PORT,()=>{
  console.log('server is running on port '+PORT);
})


app.use('/api/auth',authRoute);

