import instituteService from "../services/institute.service.js";

class InstituteController {
    async getAll(req, res, next) {
        try {
            const institutes = await instituteService.getAllInstitutes();
            res.status(200).json({
                success: true,
                message: "Institutes retrieved successfully",
                data: institutes,
                
            });
        } catch (error) {
            next(error);
        }
    }
    async create(req, res, next) {
        try {
            const institute = await instituteService.createInstitute(req.body);
            res.status(201).json({
                success: true,
                message: "Institute created successfully",
                data: institute,
            });
        } catch (error){
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const institute = await instituteService.updateInstitute(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: "Institute updated successfully",
                data: institute,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new InstituteController();