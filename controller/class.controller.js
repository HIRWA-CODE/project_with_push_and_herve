const db= require('../config/database');

const createClass=(req,res)=>{
    const {name,grade_level,subjects}=req.body;
    const insertSql="INSERT INTO classes(name"
}