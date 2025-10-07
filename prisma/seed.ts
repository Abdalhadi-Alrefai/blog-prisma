import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const [permCreate, permRead, permUpdate, permDelete, permManage] =
    await Promise.all([
      prisma.permission.create({ data: { name: "create post" } }),
      prisma.permission.create({ data: { name: "read post" } }),
      prisma.permission.create({ data: { name: "update post" } }),
      prisma.permission.create({ data: { name: "delete post" } }),
      prisma.permission.create({ data: { name: "manage users" } }),
    ]);

  const roleAdmin = await prisma.role.create({
    data: {
      name: "Admin",
      permissions: {
        create: [
          { permission_id: permCreate.id },
          { permission_id: permRead.id },
          { permission_id: permUpdate.id },
          { permission_id: permDelete.id },
          { permission_id: permManage.id },
        ],
      },
    },
  });

  const roleEditor = await prisma.role.create({
    data: {
      name: "Editor",
      permissions: {
        create: [
          { permission_id: permCreate.id },
          { permission_id: permRead.id },
          { permission_id: permUpdate.id },
        ],
      },
    },
  });

  const roleUser = await prisma.role.create({ data: { name: "User" } });
  const roleManager = await prisma.role.create({ data: { name: "Manager" } });
  const roleGuest = await prisma.role.create({ data: { name: "Guest" } });

  const user1 = await prisma.user.create({
    data: {
      name: "Abdalhadi Alrefai",
      email: "abdalhadi@gmail.com",
      password: "123456",
      role_id: roleAdmin.id,
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: "ghiath alrefai",
      email: "ghiath@gmail.com",
      password: "123456",
      role_id: roleEditor.id,
    },
  });

  const user3 = await prisma.user.create({
    data: {
      name: "ali ahmed",
      email: "ali@gmail.com",
      password: "123456",
      role_id: roleUser.id,
    },
  });

  const user4 = await prisma.user.create({
    data: {
      name: "Omar Youssef",
      email: "omar@gmail.com",
      password: "123456",
      role_id: roleManager.id,
    },
  });

  const user5 = await prisma.user.create({
    data: {
      name: "mohammed alrefai",
      email: "mohammed@gmail.com",
      password: "123456",
      role_id: roleGuest.id,
    },
  });

  const [catTech, catHealth, catBusiness, catEducation, catLifestyle] =
    await Promise.all([
      prisma.category.create({ data: { name: "Technology" } }),
      prisma.category.create({ data: { name: "Health" } }),
      prisma.category.create({ data: { name: "Business" } }),
      prisma.category.create({ data: { name: "Education" } }),
      prisma.category.create({ data: { name: "Lifestyle" } }),
    ]);

  const [tagNext, tagReact, tagPrisma, tagDB, tagTS] = await Promise.all([
    prisma.tag.create({ data: { name: "Next.js" } }),
    prisma.tag.create({ data: { name: "React" } }),
    prisma.tag.create({ data: { name: "Prisma" } }),
    prisma.tag.create({ data: { name: "Database" } }),
    prisma.tag.create({ data: { name: "TypeScript" } }),
  ]);

  const post1 = await prisma.post.create({
    data: {
      title: "Mastering Next.js",
      description: "Comprehensive guide to building apps with Next.js",
      image: "post1.jpg",
      user_id: user1.id,
      category_id: catTech.id,
      tags: {
        create: [{ tag_id: tagNext.id }, { tag_id: tagPrisma.id }],
      },
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "Healthy Living Tips",
      description: "Daily habits for a better life",
      image: "post2.jpg",
      user_id: user2.id,
      category_id: catHealth.id,
      tags: {
        create: [{ tag_id: tagReact.id }],
      },
    },
  });

  const post3 = await prisma.post.create({
    data: {
      title: "Prisma ORM for Beginners",
      description: "How to use Prisma ORM with PostgreSQL",
      image: "post3.jpg",
      user_id: user1.id,
      category_id: catTech.id,
      tags: {
        create: [{ tag_id: tagPrisma.id }, { tag_id: tagDB.id }],
      },
    },
  });

  const post4 = await prisma.post.create({
    data: {
      title: "Top 10 Startups 2025",
      description: "The most innovative companies this year",
      image: "post4.jpg",
      user_id: user3.id,
      category_id: catBusiness.id,
      tags: {
        create: [{ tag_id: tagTS.id }],
      },
    },
  });

  const post5 = await prisma.post.create({
    data: {
      title: "Learn TypeScript Easily",
      description: "Why TS is essential for modern devs",
      image: "post5.jpg",
      user_id: user4.id,
      category_id: catEducation.id,
      tags: {
        create: [{ tag_id: tagTS.id }, { tag_id: tagNext.id }],
      },
    },
  });

  const [comment1, comment2, comment3, comment4, comment5] = await Promise.all([
    prisma.comment.create({
      data: { comment: "Great post!", user_id: user1.id, post_id: post1.id },
    }),
    prisma.comment.create({
      data: { comment: "Very helpful!", user_id: user2.id, post_id: post1.id },
    }),
    prisma.comment.create({
      data: { comment: "Love Prisma!", user_id: user3.id, post_id: post3.id },
    }),
    prisma.comment.create({
      data: { comment: "Nice article!", user_id: user4.id, post_id: post5.id },
    }),
    prisma.comment.create({
      data: { comment: "Keep going!", user_id: user5.id, post_id: post2.id },
    }),
  ]);

  const [like, love, haha, wow, sad] = await Promise.all([
    prisma.reactionType.create({ data: { name: "like" } }),
    prisma.reactionType.create({ data: { name: "love" } }),
    prisma.reactionType.create({ data: { name: "haha" } }),
    prisma.reactionType.create({ data: { name: "wow" } }),
    prisma.reactionType.create({ data: { name: "sad" } }),
  ]);

  await Promise.all([
    prisma.interaction.create({
      data: {
        reaction_type_id: like.id,
        user_id: user1.id,
        post_id: post1.id,
        comment_id: comment1.id,
      },
    }),
    prisma.interaction.create({
      data: {
        reaction_type_id: love.id,
        user_id: user2.id,
        post_id: post1.id,
        comment_id: comment2.id,
      },
    }),
    prisma.interaction.create({
      data: {
        reaction_type_id: haha.id,
        user_id: user3.id,
        post_id: post3.id,
        comment_id: comment3.id,
      },
    }),
    prisma.interaction.create({
      data: {
        reaction_type_id: wow.id,
        user_id: user4.id,
        post_id: post5.id,
        comment_id: comment4.id,
      },
    }),
    prisma.interaction.create({
      data: {
        reaction_type_id: sad.id,
        user_id: user5.id,
        post_id: post2.id,
        comment_id: comment5.id,
      },
    }),
  ]);
}

main()
  .then(() => {
    console.log("Seeder completed successfully");
  })
  .catch((error) => console.log(error))
  .finally(() => prisma.$disconnect());
