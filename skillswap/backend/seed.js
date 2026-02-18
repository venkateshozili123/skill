const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/skillswap');
        console.log('Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});

        // Create Admin
        const adminPass = await bcrypt.hash('admin123', 10);
        await User.create({
            name: 'Admin User',
            email: 'admin@skillswap.com',
            password: adminPass,
            role: 'admin'
        });

        // Create Tutors
        const tutorPass = await bcrypt.hash('tutor123', 10);
        const tutors = [
            {
                name: 'Sarah Jenkins',
                email: 'sarah@design.com',
                password: tutorPass,
                role: 'tutor',
                profile: {
                    bio: 'Senior Product Designer @Meta with 10 years of experience.',
                    skills: ['UI/UX', 'Figma', 'Prototyping'],
                    hourlyRate: 50,
                    profilePic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6jW8NdZuY0SBK3XuFGHwDKbgJ6AZrrtZdWqF4WA9oie0_mDS7VI_fiXm8IESwK4-79RsHBs2KXeZrfn75XGmCr4lUnMAUfc1LIAER6t5fWSrFU2FPHyawqTIUOPQAWZs0eJg9_QTLeZjajXMdOnZlzoHd6yk9UFLT1f2j0exNykBycurj3pPjh0KCvWkNMFXUXA4juhCvFiXGLetpD4qUVPKe8nIiUNY4A0eXx7H6xnKFbmlAizdWLeqiLXFnJdlUWjRYYaCYjc9I'
                }
            },
            {
                name: 'Michael Chen',
                email: 'michael@code.com',
                password: tutorPass,
                role: 'tutor',
                profile: {
                    bio: 'Principal Engineer @Google. Specialist in React and Node.js.',
                    skills: ['React', 'Node.js', 'System Design'],
                    hourlyRate: 80,
                    profilePic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADcZ9HNifuzYJjs6rujffZHKOHADID_QcO8Jieci3pG2tE222N2jctBsf4FjnrheuczOhIUw5ErPqZq8ABrC0d2yN9Yx05rjiA_L6YHCAUXFNehmoETRspubvNIMW9BHdCXBSbguRhDwIqYGIsVPrqDwGXJwaLZsc8h-Ux6GGmCQTf3fjHfpksr47xV_EV28sN_lCpEnjIsGKqS0x-25_PSaxGG4xI9x5mO2-CS3DAJyZ1mCI0JeUiyOt1QcUD48xx5JILcfW7REe1'
                }
            },
            {
                name: 'Elena Rodriguez',
                email: 'elena@research.com',
                password: tutorPass,
                role: 'tutor',
                profile: {
                    bio: 'UX Researcher @Airbnb. I help you understand your users.',
                    skills: ['User Research', 'Usability Testing', 'Psychology'],
                    hourlyRate: 60,
                    profilePic: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5VY6Zylguc5LP72VECpfMbPysKx4GBb7TtsIsxE3ZnuHYA8BfPsHxMcqsuF74WH3e73iYnJW8dqh6FJoUEXwz6T1Ml0sowkoVbmNqIEQM6PMsXqMt6qW5BeMUFvSs98oT0QKNcZ1-8qR5J7FMxy8FKnLCkwH2xZbxY4tZPwcCG-xlsjQQlkzTpFDn59QZrEc05BSq2lOZ2MJHUZLeWNCNklPxrjIYKfnSMDwQGGY036DVHhgbXuCYRXB7FO0tVVILwJKKEdU1VOiH'
                }
            }
        ];
        await User.insertMany(tutors);

        console.log('Database seeded successfully!');
        console.log('Admin: admin@skillswap.com / admin123');
        console.log('Tutors created with password: tutor123');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
