 import { NextResponse , NextRequest} from 'next/server';
 import { connectToDatabase } from '@/lib/mongodb';
 import  getDataFromToken  from '@/lib/getDataFromToken';


 connectToDatabase();

