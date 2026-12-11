 import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import User from "../models/user.js";
import Course from "../models/course.js";
import Enrollment from "../models/enrollment.js";

const instructorId=new mongoose.Types.ObjectId();
const studentId=new mongoose.Types.ObjectId();
const courseId=new mongoose.Types.ObjectId();

//user model tests
test("User: should accept valid user data",async()=>{
    const user=new User({
        name:"Test Student",
        email:"teststudent@example.com",
        role:"student"
    });
    await assert.doesNotReject(user.validate());
});

test("User: should reject missing name",async()=>{
    const user=new User({
        email:"test@example.com",
        role:"student"
    });
    await assert.rejects(user.validate(),{name:"ValidationError"});
});

test("User: should reject invalid role",async()=>{
    const user = new User({
        name:"Test Student",
        email:"test@example.com",
        role:"manager"
    });
    await assert.rejects(user.validate(), {
        name: "ValidationError"
    });
});

//course model tests
test("Course: should accept valid course data",async()=>{
    const course=new Course({
        title:"MongoDB Basics",
        description:"Learn MongoDB",
        category:"Database",
        instructor:instructorId,
        rating:4
    });
    await assert.doesNotReject(course.validate());
});

test("Course: should reject missing title",async()=>{
    const course=new Course({
        description:"Learn MongoDB",
        category:"Database",
        instructor:instructorId
    });
    await assert.rejects(course.validate(),{
        name:"ValidationError"
    });
});

test("Course: should reject rating above 5",async()=>{
    const course=new Course({
        title:"MongoDB Basics",
        description:"Learn MongoDB",
        category:"Database",
        instructor:instructorId,
        rating:6
    });
    await assert.rejects(course.validate(),{name:"ValidationError"});
});


//enrollment model test
test("Enrollment: should accept valid enrollment data",async()=>{
    const enrollment=new Enrollment({
        course:courseId,
        student:studentId,
        progress:50
    });
    await assert.doesNotReject(enrollment.validate());
});

test("Enrollment: should reject progress above 100",async()=>{
    const enrollment=new Enrollment({
        course:courseId,
        student:studentId,
        progress:150
    });
    await assert.rejects(enrollment.validate(),{
        name:"ValidationError"
    });
});

test("Enrollment: should reject progress below 0",async()=>{
    const enrollment=new Enrollment({
        course:courseId,
        student:studentId,
        progress:-10
    });
    await assert.rejects(enrollment.validate(),{
        name:"ValidationError"
    });
});
