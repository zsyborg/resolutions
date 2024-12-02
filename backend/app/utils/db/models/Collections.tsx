// models/User.ts
import db from '../mysql';

interface Collections {
  id: number;
  name: string;
  email: string;
}

const AllColl = {
  async getAll(): Promise<Collections[]> {
    const [rows] = await (await db).query('SELECT * FROM collections');
    return rows;
  },
};

export default AllColl;