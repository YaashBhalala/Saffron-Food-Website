import express from "express"
import { loginAdmin,registerAdmin,listAdmins,listoneAdmin,removeAdmin} from "../controllers/adminController.js"

const adminRouter = express.Router()

adminRouter.post("/loginAdmin",loginAdmin)
adminRouter.post("/registerAdmin",registerAdmin)
adminRouter.get("/listAdmin",listAdmins)
adminRouter.post("/listoneAdmin",listoneAdmin)
adminRouter.post("/removeAdmin",removeAdmin)
export default adminRouter;