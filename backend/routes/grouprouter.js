const GroupRouter=require("express").Router();
const { groupRegistration, updateGroup,  deleteGroup } =require('../controllers/groupcontroller.js');
const { fetchAll, fetchOne} =require('../controllers/groupcontroller.js');

GroupRouter.post('/addG',groupRegistration);

GroupRouter.put('/update/:id',updateGroup);

GroupRouter.delete('/delete/:id', deleteGroup);

GroupRouter.get('/',fetchAll);

GroupRouter.get('/:id',fetchOne);

module.exports = GroupRouter;