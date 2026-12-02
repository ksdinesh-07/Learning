
// import connect_database from './config/database.js';

// import User from './models/user.js';
// import Lesson from './models/lesson.js';
// import Course_Embedded from './models/course_embedded.js';
// import Course_Referenced from './models/course_reference.js';
// import Enrollment from './models/enrollment.js';

// async function test_models() {
//     try {
//         await connect_database();

//         // Ensure unique email index is created
//         await User.init();

//         // 1. Create instructor
//         const instructor = await User.create({
//             name: 'Dinesh',
//             email: 'dinesh@example.com',
//             role: 'instructor'
//         });

//         // 2. Create student
//         const student = await User.create({
//             name: 'Arun',
//             email: 'arun@example.com',
//             role: 'student'
//         });

//         console.log('Users created');

//         // 3. Create lessons
//         const lesson1 = await Lesson.create({
//             title: 'Introduction to MongoDB',
//             content: 'Learn MongoDB basics',
//             duration: 30
//         });

//         const lesson2 = await Lesson.create({
//             title: 'MongoDB CRUD Operations',
//             content: 'Learn Create, Read, Update and Delete',
//             duration: 45
//         });

//         console.log('Lessons created');

//         // 4. Create embedded course
//         const embedded_course = await Course_Embedded.create({
//             title: 'MongoDB Complete Course',
//             description: 'Learn MongoDB from basics',
//             category: 'Database',
//             lessons: [
//                 {
//                     title: 'Introduction to MongoDB',
//                     content: 'Learn MongoDB basics',
//                     duration: 30
//                 },
//                 {
//                     title: 'MongoDB CRUD Operations',
//                     content: 'Learn CRUD operations',
//                     duration: 45
//                 }
//             ],
//             instructor: instructor._id,
//             students: [student._id]
//         });

//         console.log('Embedded course created');

//         // 5. Create referenced course
//         const referenced_course = await Course_Referenced.create({
//             title: 'Advanced MongoDB',
//             description: 'Learn advanced MongoDB concepts',
//             category: 'Database',
//             lessons: [lesson1._id, lesson2._id],
//             instructor: instructor._id,
//             students: [student._id]
//         });

//         console.log('Referenced course created');

//         // 6. Create enrollment
//         const enrollment = await Enrollment.create({
//             course: referenced_course._id,
//             student: student._id,
//             progress: 50
//         });

//         console.log('Enrollment created');

//         // 7. Read referenced course using populate
//         const populated_course = await Course_Referenced
//             .findById(referenced_course._id)
//             .populate('lessons')
//             .populate('instructor')
//             .populate('students');

//         console.log('\nReferenced course details:');
//         console.log(populated_course);

//         // 8. Read enrollment using populate
//         const populated_enrollment = await Enrollment
//             .findById(enrollment._id)
//             .populate('course')
//             .populate('student');

//         console.log('\nEnrollment details:');
//         console.log(populated_enrollment);

//         // 9. Test custom validators
//         console.log('\nTesting custom validators');

//         const invalid_email = new User({
//             name: 'Test User',
//             email: 'invalidemail.com',
//             role: 'student'
//         });

//         await invalid_email.validate()
//             .catch(error => console.log('Email validation:', error.message));

//         const invalid_lesson = new Lesson({
//             title: 'Invalid Lesson',
//             content: 'Testing duration',
//             duration: 0
//         });

//         await invalid_lesson.validate()
//             .catch(error => console.log('Duration validation:', error.message));

//         const invalid_enrollment = new Enrollment({
//             course: referenced_course._id,
//             student: student._id,
//             progress: 150
//         });

//         await invalid_enrollment.validate()
//             .catch(error => console.log('Progress validation:', error.message));

//     }
//     catch (error) {
//         console.error('Error:', error);
//     }
// }

// test_models();


// //enrollment 


// enrollment_schema.pre('save', async function () {

//     // Check whether this student is already enrolled
//     const existing_enrollment = await this.constructor.findOne({
//         course: this.course,
//         student: this.student
//     });

//     if (existing_enrollment) {
//         throw new Error('Student is already enrolled in this course');
//     }

//     console.log('Pre-save hook: Enrollment checked successfully');
// });


// course_embedded_schema.post('save', function (doc) {
//     console.log('New embedded course created:');
//     console.log('Course title:', doc.title);
//     console.log('Course ID:', doc._id);
// });

// course_reference_schema.post('save', function (doc) {
//     console.log('New referenced course created:');
//     console.log('Course title:', doc.title);
//     console.log('Course ID:', doc._id);
// });


// course_embedded_schema.methods.calculate_total_duration = function () {
//     return this.lessons.reduce((total, lesson) => {
//         return total + lesson.duration;
//     }, 0);
// };

// course_embedded_schema.methods.calculate_total_duration = function () {

//     let total_duration = 0;

//     for (let lesson of this.lessons) {
//         total_duration = total_duration + lesson.duration;
//     }

//     return total_duration;
// };

// const total_duration = embedded_course.calculate_total_duration();
// console.log("Total Embedded Course Duration:", total_duration, "minutes");

// course_reference_schema.methods.calculate_total_duration = async function () {

//     const lessons = await mongoose.model('Lesson').find({
//         _id: { $in: this.lessons }
//     });

//     let total_duration = 0;

//     for (let lesson of lessons) {
//         total_duration = total_duration + lesson.duration;
//     }

//     return total_duration;
// };

// course_reference_schema.statics.find_by_category = function (category) {
//     return this.find({ category: category });
// };

// const database_courses =
//     await Course_Referenced.find_by_category('Database');

// console.log("Courses in Database category:");
// console.log(database_courses);