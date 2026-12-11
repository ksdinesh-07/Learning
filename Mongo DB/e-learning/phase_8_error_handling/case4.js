import test,{before, after} from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";
import "dotenv/config"

import app from "../app.js";

// const testDatabase=`mongodb://127.0.0.1:27017/e-learning_phase8_test_${process.pid}`;
const testDatabase =`mongodb://127.0.0.1:27017/e-learning_phase8_test_${process.pid}`;
const testEmail=`phase8_test_${process.pid}@example.com`;

before(async()=>{
    await mongoose.connect(testDatabase);
});

after(async()=>{
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
});

//test for the valid user 
test("POST /api/users - should create a user",async()=>{
    const response = await request(app).post("/api/users")
        .send({
            name:"Test Student",
            email:testEmail,
            role:"student"
        });
    assert.equal(response.status,201);
    assert.equal(response.body.success,true);
    assert.equal(response.body.data.name,"Test Student");
    assert.equal(response.body.data.email,testEmail);
});

//test for the valid user
test("POST /api/users - should reject missing name",async()=>{
    const response = await request(app).post("/api/users")
        .send({
            email:"invalid_test@example.com",
            role:"student"
        });
    assert.equal(response.status,400);
    assert.equal(response.body.success,false);
    assert.match(response.body.message,/name/i);
});

//test for invalid route
test("GET /api/unknown - should return 404",async()=>{
    const response = await request(app).get("/api/unknown");
    assert.equal(response.status,404);
    assert.equal(response.body.success,false);
});
