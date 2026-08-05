import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "./prisma";
import bcrypt from "bcryptjs";
export const {handlers, signIn, signOut, auth } = NextAuth({
    adapter:PrismaAdapter(prisma),
    providers:[Google,GitHub,
        Credentials({
            credentials:{
                email:{},
                password:{}
            },
            authorize:async (credentials) => {
                const email = credentials.email as string;
                const password = credentials.password as string
                const user = await prisma.user.findUnique({
                    where:{email}
                })
                if (!user || !user.password) {
                    return null;
                  }
                  const isValid = await bcrypt.compare(password,user.password);
                  if(!isValid){
                    return null
                  }
                  return user
            }
        })
    ],
    session:{strategy:"jwt"},
    callbacks: {
        async jwt({ token, user }) {
          if (user) {
            token.id = user.id;
          }
          return token;
        },
        async session({ session, token }) {
          if (session.user) {
            session.user.id = token.id as string;
          }
          return session;
        },
      },
    });
