import prisma from "./script.ts";

const main = async () => {
    try {
        await prisma.user.deleteMany();
        const user = await prisma.user.createMany({
            data: [{
                name: "Kyle",
                email: "kyle@gmail0.com",
                age: 27,
            },
            {
                name: "Kyle",
                email: "kyle@gmail2.com",
                age: 17,
                },
            {
                name: "Kyle",
                email: "kyle@gmail3.com",
                age: 7,
            },
                {
                name: "Sally",
                email: "sally@gmail.com",
                age: 32,
            },
        
            ],
        })
        console.log("User Data: ", user);
    } catch (error:any) {
        console.log(error.message); 
    }finally {
        await prisma.$disconnect();
    }
}

main();

const findUniqueValue = async () => {
    try {
        //* used to query fields with the unique constraint set
        const user = await prisma.user.findUnique({
            where: {
                email: "kyle@gmail.com"
            }
        })

        //* returns the first value with the value that match the specified query
        const manyUsers = await prisma.user.findFirst({
            where: {
                name: "Sally"
            }, select: {
            name: true
        }
        })
        console.log("User Data: ", user);
        console.log("Many users: ", manyUsers);
    } catch (error: any) {
        console.error(error.message)
    }
}

const findManyValues = async () => {
    try {
        //* used to query fields with the unique constraint set
        const users = await prisma.user.findMany({
            where: {
               email: {
                contains: "com"
                },
                name: {
                contains: "Kyle"
                },
                age: {
                    equals: 7
                }
            }, distinct: [
                "name", "age"
            ], take: 3, orderBy: {
                age: "desc"
            }
        })

        //* returns the first value with the value that match the specified query
        const manyUsers = await prisma.user.findFirst({
            where: {
                AND: [
                    { name: "Sally" },
                    { age: {gt: 7} }
                ]
            }
        })
        console.log("Users Data from findMany: ", users);
        console.log("Many users: ", manyUsers);
    } catch (error: any) {
        console.error(error.message)
    }
}


const findPosts = async () => {
    try {
        //* used to query fields with the unique constraint set
        const users = await prisma.post.findMany({
            where: {
                author: {
                    is: {
                       age:7
                   }
               }
           }
        })

        console.log("User: ", users)
    } catch (error: any) {
        console.error(error.message)
    }
}

// findPosts()


const updateUser = async () => {
    try { 
        const users = await prisma.user.update({
            where: {
              email: "sally@gmail.com",
            },
            data: {
                userPreference: {
                    create: {
                       emailUpdates: true
                   }
               }
            }
             
        })
        console.log("Updated names in updateMany:", users);
    } catch (error: any) {
        console.error(error.message)
    }
}

const deleteUser = async () => {
    const user = await prisma.user.delete({
        where: {
            email: "kyle@gmail3.com"
        }
    })
    console.log("Deleted user ", user);
}

const deleteAllUsers = async () => {
    const allUsers = await prisma.user.deleteMany();
    console.log("All deleted users: ", allUsers);
}


deleteAllUsers();
//findManyValues()
//findUniqueValue()
//updateUser()
//deleteUser();

