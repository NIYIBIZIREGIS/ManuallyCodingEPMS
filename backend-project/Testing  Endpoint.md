Id to be used fro testing 6a0efedbbbf39a90636c79cf


POST http://localhost:5000/api/auth/login
Body:
{
    "username":"testuser1",
    "password":"Testuser1@123"
}

Response
{"message":"Login successfully","user":{"id":"6a105c98b4e46d4daadf17f1","username":"testuser1","email":"tesstuser1@gmail.com"},"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMTA1Yzk4YjRlNDZkNGRhYWRmMTdmMSIsInVzZXJuYW1lIjoidGVzdHVzZXIxIiwiZW1haWwiOiJ0ZXNzdHVzZXIxQGdtYWlsLmNvbSIsImlhdCI6MTc3OTY5NTI1MSwiZXhwIjoxNzgwMzAwMDUxfQ.-0C9Iog3kDxIRIVHHK-0WKG5d4p3dCuN73eNlhCE6Sw"}






0.1.creating user
POST http://localhost:5000/api/auth/register
Body{
{
    "username":"testuser1",
    "email":"tesstuser1@gmail.com",
    "password":"Testuser1@123"
}
}
Response:{
    {"message":"User registered successfully","user":{"id":"6a105c98b4e46d4daadf17f1","username":"testuser1","email":"tesstuser1@gmail.com"}}
}
0.2. Loging in 
POST  http://localhost:5000/api/auth/login
Body:{
    {
    "username":"testuser1",
    "password":"Testuser1@123"
}
}

{"message":"Login successfully","user":{"id":"6a105c98b4e46d4daadf17f1","username":"testuser1","email":"tesstuser1@gmail.com"},"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMTA1Yzk4YjRlNDZkNGRhYWRmMTdmMSIsInVzZXJuYW1lIjoidGVzdHVzZXIxIiwiZW1haWwiOiJ0ZXNzdHVzZXIxQGdtYWlsLmNvbSIsImlhdCI6MTc3OTQ1NzI4NCwiZXhwIjoxNzgwMDYyMDg0fQ.wQExz7ksfZ9YFjCL5FPznN70J7u8DwumsG_aWO3013k"}


1.department
GET: http://localhost:5000/api/department/

{"message":"Departement fetched successfully","alldepartments":[{"_id":"6a10130b2164e5a429bc9e7a","departmentCode":"IT","departmentName":"Information Technology","grossSalary":120000,"createdAt":"2026-05-22T08:25:47.713Z","updatedAt":"2026-05-22T08:25:47.713Z","__v":0},{"_id":"6a10179ab2dc22c5e0dd928e","departmentCode":"FM","departmentName":"Finance Management","grossSalary":180000,"createdAt":"2026-05-22T08:45:14.548Z","updatedAt":"2026-05-22T08:45:45.070Z","__v":0}]}


2.employee creation
POST: http://localhost:5000/api/employees/create

Body:{
    {
    "employeeName":"Testemployee",
    "phoneNumber":"0782036454",
    "position":"Junior developer",
    "department":"6a10179ab2dc22c5e0dd928e"
},

}

Response
{"message":"Employee created successfully","newEmployee":{"employeeName":"Testemployee","phoneNumber":782036454,"position":"Junior developer","department":"6a10179ab2dc22c5e0dd928e","_id":"6a104efd84e0225538a462c2"}}

{"message":"Employee created successfully","newEmployee":{"employeeName":"Secodn employee","phoneNumber":782036454,"position":"General Cleaner","department":"6a10179ab2dc22c5e0dd928e","_id":"6a105880a5bdaae40de5d54e"}}


3.employee 
POST  http://localhost:5000/api/employees/create

request body
{
    "employeeName":"First Employees",
    "position":"Full staak developer",
    "phoneNumber":"0782036454",
    "departmentId":"6a10130b2164e5a429bc9e7a",
    "createdBy":"6a0efedbbbf39a90636c79cf"
    
}
Response 
{"message":"Employee created successfully","employee":{"_id":"6a11e6734557d904eb8f1511","employeeName":"First Employees","phoneNumber":782036454,"position":"Full staak developer","hiredate":"2026-05-23T17:34:14.897Z","department":{"_id":"6a10130b2164e5a429bc9e7a","departmentCode":"IT","departmentName":"Information Technology"},"createdBy":{"_id":"6a0efedbbbf39a90636c79cf","email":"testuser@gmail.com"},"createdAt":"2026-05-23T17:40:03.055Z","updatedAt":"2026-05-23T17:40:03.055Z","__v":0}},


{"message":"Employee created successfully","employee":{"_id":"6a11e6d84557d904eb8f1512","employeeName":"Second Employees","phoneNumber":782036455,"position":"Frontend  developer","hiredate":"2026-05-23T17:34:14.897Z","department":{"_id":"6a10130b2164e5a429bc9e7a","departmentCode":"IT","departmentName":"Information Technology"},"createdBy":{"_id":"6a0efedbbbf39a90636c79cf","email":"testuser@gmail.com"},"createdAt":"2026-05-23T17:41:44.088Z","updatedAt":"2026-05-23T17:41:44.088Z","__v":0}}

Updating the employee
PUT http://localhost:5000/api/employees/6a11e6734557d904eb8f1511

Request body

{
    "employeeName":"Third Employees",
    "position":"Frontend  developer",
    "phoneNumber":"07820355",
    "departmentId":"6a10130b2164e5a429bc9e7a",
    "createdBy":"6a0efedbbbf39a90636c79cf"
    
}

Response
{"message":"Employee updated successfully","employee":{"_id":"6a11e6734557d904eb8f1511","employeeName":"Third Employees","phoneNumber":7820355,"position":"Frontend  developer","hiredate":"2026-05-23T17:34:14.897Z","department":{"_id":"6a10130b2164e5a429bc9e7a","departmentCode":"IT","departmentName":"Information Technology"},"createdBy":"6a0efedbbbf39a90636c79cf","createdAt":"2026-05-23T17:40:03.055Z","updatedAt":"2026-05-23T17:43:36.246Z","__v":0}}



also deleting employee works by using DELETE method 
DELETE  http://localhost:5000/api/employees/6a11e6734557d904eb8f1511



4.Allowances
GET   http://localhost:5000/api/allowances

POST  http://localhost:5000/api/allowances

Body:
{
    "allowanceName": "Housing Allowance",
    "Amount": 50000,
    "description": "Monthly housing stipend",
    "allowedBy": "6a105c98b4e46d4daadf17f1",
    "employeeId": "6a11e6d84557d904eb8f1512"
}
Response:
{"message":"Allowance created successfully","data":{"_id":"6a14042814b2fb7120791147","allowanceName":"Housing Allowance","Amount":50000,"description":"Monthly housing stipend","allowedBy":{"_id":"6a105c98b4e46d4daadf17f1","username":"testuser1","email":"tesstuser1@gmail.com"},"employeeId":{"_id":"6a11e6d84557d904eb8f1512","employeeName":"Second Employees","phoneNumber":782036455,"position":"Frontend  developer","department":"6a10130b2164e5a429bc9e7a"},"createdAt":"2026-05-25T08:11:20.141Z","updatedAt":"2026-05-25T08:11:20.141Z","__v":0}}

updating and deleting also workd as well


5.Deduction
GET http://localhost:5000/api/deductions
POST http://localhost:5000/api/deductions
Body {
    "deductionName": "Insurance Deduction",
    "Amount": 60000,
    "description": "Monthly insurance rate ",
    "deductedBy": "6a105c98b4e46d4daadf17f1",
    "employeeId": "6a11e6d84557d904eb8f1512"
}
Response
{"message":"Deduction created successfully","data":{"_id":"6a140aaa59e13e3c5f4e6030","deductionName":"Insurance Deduction","Amount":60000,"description":"Monthly insurance rate ","deductedBy":{"_id":"6a105c98b4e46d4daadf17f1","username":"testuser1","email":"tesstuser1@gmail.com"},"employeeId":{"_id":"6a11e6d84557d904eb8f1512","employeeName":"Second Employees","phoneNumber":782036455,"position":"Frontend  developer","department":"6a10130b2164e5a429bc9e7a"},"createdAt":"2026-05-25T08:39:06.995Z","updatedAt":"2026-05-25T08:39:06.995Z","__v":0}}

6.Payment
GET http://localhost:5000/api/payments
POST http://localhost:5000/api/payments
Body  {
    "employeeId":"6a11e6d84557d904eb8f1512",
    "month":"January 2026",
    "year":2026
}
Response
{"message":"Payment Created successfully","data":{"_id":"6a144c3f68392aa6f7dafa45","paymentDate":"2026-05-25T13:18:55.455Z","paymentStatus":"Pending","employeeId":{"_id":"6a11e6d84557d904eb8f1512","employeeName":"Second Employees","phoneNumber":782036455,"position":"Frontend  developer","hiredate":"2026-05-23T17:34:14.897Z","department":{"_id":"6a10130b2164e5a429bc9e7a","departmentName":"Information Technology","grossSalary":120000},"createdBy":"6a0efedbbbf39a90636c79cf","createdAt":"2026-05-23T17:41:44.088Z","updatedAt":"2026-05-23T17:41:44.088Z","__v":0},"totalAllowance":0,"totalDeduction":0,"netSalary":120000,"month":"January 2026","year":2026,"createdAt":"2026-05-25T13:18:55.477Z","updatedAt":"2026-05-25T13:18:55.477Z","__v":0}}