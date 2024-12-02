'use server'
import type { NextApiRequest, NextApiResponse } from 'next'
import dbConnect from '@/app/utils/db/dbConnect'
const MONGODBURI = process.env.MONGODB!
import clientPromise from '@/app/utils/db/mongodb'
import { MongoClient } from 'mongodb'
import { count } from 'console'

const playground = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method === 'GET') {


  await dbConnect()
  await clientPromise

  try {
    
  const clt = new MongoClient(MONGODBURI)
  const leaderboard = clt.db("DatasetS").collection("Companies")

  // const topUsers = await leaderboard.find().sort({ score: -1 }).limit(3).toArray();
  const topUsers = await leaderboard.find().toArray();
  const counter = topUsers.length;
  clt.close()

      res.status(200).json({ success: true, data: counter  })
    } catch (error) {
      res.status(400).json({ success: false })
    }
  
      // res.status(200).json({ message: 'Rested in successfully' });
    } else {
      res.status(405).json({ message: 'Method not allowed' });
  }
};

export default playground;