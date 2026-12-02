import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/recommend", async(req, res) => {

    try{
        const response = await axios.post("http://127.0.0.1:8000/predict", req.body);

        res.status(200).json(response.data);
    }catch(error){
        console.error("Crop recommendation error: ", error.message);

        res.status(500).json({
            message: "Unable to generate crop recommendation"
        });
    }
});
export default router;