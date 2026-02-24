 import { NextResponse , NextRequest} from 'next/server';
 import { connectToDatabase } from '@/dbConfig/dbConfig';
 import  {getDatafromToken}  from '@/helpers/getDatafromToken';
import User from '@/models/userModel';
 


 connectToDatabase();

export async function GET(request: NextRequest) {
    try {
        const userId = await getDatafromToken(request);
       const user = await User.findById( userId).select("-password");
        return NextResponse.json({ message : "User fetched successfully", data :  user }, { status: 200 });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 401 });
    }   }