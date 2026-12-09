import request from "supertest";
import app from "../app.js";
import dotenv from "dotenv";
dotenv.config();

import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";

beforeAll(async () => {
  await connectTestDB();
});

beforeEach(async () => {
  await clearTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

describe("Student API Testing", () => {
  test("GET students", async () => {
    const response = await request(app).get("/api/students");
    expect(response.statusCode).toBe(200);
  });
});

test("POST student", async () => {
  const newStudent = {
    name: "godwin",
    email: "test@gmail.com",
    department: "CSBS",
    age: 19,
    password: "test12345",
    imageUrl: "imageUrl",
    imagePublicId: "imagePublicId",
  };

  const response = await request(app).post("/api/students").send(newStudent);

  expect(response.statusCode).toBe(201);
  expect(response.body.message).toBe("Student created successfully");
});

test("put student", async () => {
  const newStudent = {
    name: "godwin",
    email: "test@gmail.com",
    department: "CSBS",
    age: 19,
    password: "test12345",
    imageUrl: "imageUrl",
    imagePublicId: "imagePublicId",
  };

  const response = await request(app).post("/api/students").send(newStudent);

  let studentId = response.body.student._id;

  const updatedStudent = {
    name: "god",
    email: "test@gmail.com",
    department: "CSBS",
    age: 20,
    password: "test12345",
    imageUrl: "imageUrl",
    imagePublicId: "imagePublicId",
  };

  expect(response.statusCode).toBe(201);

  const updateResponse = await request(app)
    .put(`/api/students/${studentId}`)
    .send(updatedStudent);

  expect(updateResponse.statusCode).toBe(200);
  expect(updateResponse.body.message).toBe("Student updated successfully");
});

test("delete student", async () => {
  const newStudent = {
    name: "godwin",
    email: "test@gmail.com",
    department: "CSBS",
    age: 19,
    password: "test12345",
    imageUrl: "imageUrl",
    imagePublicId: "imagePublicId",
  };

  const response = await request(app).post("/api/students").send(newStudent);

  let studentId = response.body.student._id;

  expect(response.statusCode).toBe(201);

  const deleteResponse = await request(app)
    .delete(`/api/students/${studentId}`);

  expect(deleteResponse.statusCode).toBe(200);
  expect(deleteResponse.body.message).toBe("Student deleted successfully");
});


// beforeAll(async () => {
//     await connectDB();
// });

// afterAll(async () => {
//     await mongoose.disconnect();
// },15000);

// describe("Student API Testing",()=>{
//     test("GET /api/student should return success",async()=>{
//         const response=await request(app).get("/api/student");
//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api");
//     });

//     test("GET /api/student should return success 401",async()=>{
//         const response=await request(app).get("/api/students");
//         expect(response.status).toBe(401);
//     });
// });

// const agent = request.agent(app);
// let studentId;

// const testStudent={
//     name:"Test Student",
//     email:"test@gmail.com",
//     department:"Computer Science",
//     age:22,
//     password:"test123456",
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// };

// beforeAll(async()=>{
//     const login=await agent
//     .post("/api/students/login")
//     .set("Content-Type","application/json; charset=utf-8")
//     .send({
//         email:process.env.TEST_EMAIL,
//         password:process.env.TEST_PASSWORD
//     });

//     console.log("Login status:",login.status);
//     console.log("Login response:", login.body);

//     expect(login.status).toBe(200);
// },30000);

// afterAll(async()=>{
//     await mongoose.disconnect();
// },10000);

// describe("Student CRUD Testing",()=>{

//     test("POST - Add student",async()=>{
//         const response=await agent
//          .post("/api/students")
//          .send(testStudent);

//         expect(response.status).toBe(201);
//         expect(response.body.message).toBe("Student created successfully")

//         studentId=response.body.student_id;
//     });
// });