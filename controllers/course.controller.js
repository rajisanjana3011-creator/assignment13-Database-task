const courseModel = require("../models/course.model");

// API Logics

// GET api
const allCourses = async (req, res) => {
    try {
        const courses = await courseModel.find();
        res.status(200).json(courses);
    } catch (err) {
        res.status(500).json({ message: "Courses Fetching failed" });
    }
};

// POST api
const createCourse = async (req, res) => {
    try {
        const { title, author, price } = req.body;

        if(!title || title.trim() === "") {
            return res.status(400).json({message: "Title is required"});
        }
        if(!price || price <= 0) {
            return res.status(400).json({message: "Price is required"});
        }
    

        const course = await courseModel.create({ title, author, price });

        res.status(201).json(courses);
    } catch (err) {
        res.status(500).json({ message: "Course Creation Failed" })
    }
};

//PUT Api


const   updateCourse = async (req, res) => {
    try {

        const updateCourse = await courseModel.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        res.status(200).json(updateCourse);
    } catch (err) {
        res.status(500).json({ message: "Courses Updation Failed" })
    }
};

// DELETE api
const deleteCourse = async (req, res) => {
    try {

        await courseModel.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Course Deleted" });
    } catch (err) {
        res.status(500).json({ message: "Course deletion Failed" });
    }
};

module.exports = { allCourses, createCourse, updateCourse, deleteCourse }