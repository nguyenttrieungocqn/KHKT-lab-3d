const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const studentNames = [
  "An", "Bình", "Châu", "Dương", "Đức", "Giang", "Hải", "Khánh", "Lâm", "Minh",
  "Ngọc", "Oanh", "Phong", "Quang", "Sơn", "Trang", "Uyên", "Vũ", "Xuân", "Yến",
  "Tùng", "Huy", "Nam", "Long", "Thành", "Hưng", "Đạt", "Tuấn", "Hoàng", "Việt"
];

const lastNames = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng", "Bùi", "Đỗ", "Hồ", "Ngô", "Dương"];

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

async function main() {
  console.log("Bắt đầu tạo dữ liệu ảo (Seeding)...");

  // Create a default Quiz to associate with ExamResults and Assignments
  let quiz = await prisma.quiz.findFirst({ where: { isGlobal: true } });
  if (!quiz) {
    // Look for any quiz
    quiz = await prisma.quiz.findFirst();
  }
  
  if (!quiz) {
    console.log("Đang tạo một bài kiểm tra mặc định...");
    // We need an admin to create a quiz
    let admin = await prisma.user.findFirst({ where: { role: 'admin' } });
    if (!admin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      admin = await prisma.user.create({
        data: {
          email: 'admin_seed@chemlab.com',
          password: hashedPassword,
          role: 'admin',
          full_name: 'Admin Seed'
        }
      });
    }

    quiz = await prisma.quiz.create({
      data: {
        title: "Bài kiểm tra Hóa học Tổng hợp",
        description: "Kiểm tra kiến thức cơ bản",
        createdBy: admin.id,
        isGlobal: true,
        questions: {
          create: [
            { text: "Nước cấu tạo từ gì?", type: "multiple_choice", options: "[\"H2O\", \"CO2\", \"O2\", \"H2\"]", correctAnswerIndex: 0, difficulty: "easy" }
          ]
        }
      }
    });
  }

  const hashedPassword = await bcrypt.hash('123456', 10);

  let createdCount = 0;

  for (let i = 0; i < 30; i++) {
    const firstName = studentNames[Math.floor(Math.random() * studentNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const fullName = `${lastName} ${firstName}`;
    const email = `${firstName.toLowerCase()}${Math.floor(Math.random() * 1000)}@student.edu.vn`;

    // Try to create user
    try {
      const user = await prisma.user.create({
        data: {
          email: email,
          password: hashedPassword,
          role: 'user',
          full_name: fullName,
          createdAt: randomDate(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), new Date()) // past 30 days
        }
      });

      // Create 3-10 study logs for this user
      const logCount = Math.floor(Math.random() * 8) + 3;
      const activities = ["Học bài giảng", "Làm thí nghiệm ảo", "Ôn tập kiến thức", "Giải bài tập"];
      for (let j = 0; j < logCount; j++) {
        await prisma.studyLog.create({
          data: {
            userId: user.id,
            activity: activities[Math.floor(Math.random() * activities.length)],
            duration: Math.floor(Math.random() * 60) + 10, // 10 to 70 minutes
            createdAt: randomDate(user.createdAt, new Date())
          }
        });
      }

      // Create 1-5 exam results
      const examCount = Math.floor(Math.random() * 5) + 1;
      for (let j = 0; j < examCount; j++) {
        const score = Math.floor(Math.random() * 60) + 40; // Score between 40 and 100
        await prisma.examResult.create({
          data: {
            userId: user.id,
            quizId: quiz.id,
            score: score,
            totalQuestions: 10,
            timeTaken: Math.floor(Math.random() * 600) + 120, // 2 to 12 minutes in seconds
            answers: "{}",
            createdAt: randomDate(user.createdAt, new Date())
          }
        });
      }

      // Create assignments
      await prisma.assignment.create({
        data: {
          userId: user.id,
          quizId: quiz.id,
          status: Math.random() > 0.3 ? 'completed' : 'pending',
          score: Math.random() > 0.3 ? Math.floor(Math.random() * 60) + 40 : null,
          createdAt: user.createdAt,
          completedAt: Math.random() > 0.3 ? randomDate(user.createdAt, new Date()) : null
        }
      });

      createdCount++;
    } catch (e) {
      // Ignore unique constraint errors for email
      if (e.code !== 'P2002') {
        console.error("Lỗi:", e);
      }
    }
  }

  console.log(`Đã tạo thành công ${createdCount} học sinh ảo với đầy đủ dữ liệu thời gian, bài tập và điểm số.`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
