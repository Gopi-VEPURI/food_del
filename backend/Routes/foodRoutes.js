
import express from 'express';
import multer from 'multer';
import { addFood,foodList,removeFood,foodListByCategory,itemByName} from '../Controller/foodController.js';


const foodRouter = express.Router();

// Multer storage configuration
const storage = multer.diskStorage({
  destination:"Uploads",
  filename: (req, file, cb) => { cb(null, 'Uploads'); // folder to save the file
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`); // generate unique filename
  }
});

const upload = multer({ storage: storage });

// Handle image upload with the correct field name ('image')
foodRouter.post('/add', upload.single('image'), addFood);
foodRouter.get('/list',foodList);
foodRouter.get('/itemByName',itemByName)
foodRouter.get('/category',foodListByCategory);
foodRouter.post('/remove',removeFood);

export default foodRouter;
