import db from '../models/index.js';

const {Institute} = db;

class InstituteService {
    async getAllInstitutes() {
        return await Institute.findAll();
    }

    async createInstitute(data){
        return await Institute.create(data);
    }

    async updateInstitute(id, data){
        await Institute.update(data, {
            where: {
            Institute_id:id,
            },
        });
    return await Institute.findOne({
        where: {
        Institute_id:id,
        },    });
    }
}
export default new InstituteService();