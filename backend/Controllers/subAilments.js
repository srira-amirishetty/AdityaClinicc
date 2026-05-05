const express = require('express');
const router = express.Router();
const SubServices = require('../Models/subAilments');

// Add a new main service
router.post('/add-main-service' ,async (req, res) => {
    const { main_service } = req.body;

    try {
        const newService = new SubServices({ main_service, sub_services: [] });
        await newService.save();
        res.status(201).json({ message: 'Main service added successfully!', data: newService });
    } catch (error) {
        res.status(500).json({ message: 'Failed to add main service', error });
    }
});

// Add a sub-service to a main service
router.post('/add-sub-service' ,async (req, res) => {
    const { main_service, sub_service } = req.body;

    try {
        const service = await SubServices.findOne({ main_service });
        if (!service) {
            return res.status(404).json({ message: 'Main service not found' });
        }
        service.sub_services.push(sub_service);
        await service.save();
        res.status(200).json({ message: 'Sub-service added successfully!', data: service });
    } catch (error) {
        res.status(500).json({ message: 'Failed to add sub-service', error });
    }
});

// Get all main services
router.get('/main-services', async (req, res) => {
    try {
        const services = await SubServices.find({}, { main_service: 1, sub_services: 1 });
        res.status(200).json({ message: 'Fetched main services', data: services });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch main services', error });
    }
});

// Delete a sub-service
router.post('/delete-sub-service' ,async (req, res) => {
    const { main_service, sub_service } = req.body;

    try {
        const service = await SubServices.findOne({ main_service });
        if (!service) {
            return res.status(404).json({ message: 'Main service not found' });
        }
        service.sub_services = service.sub_services.filter(item => item !== sub_service);
        await service.save();
        res.status(200).json({ message: 'Sub-service deleted successfully!', data: service });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete sub-service', error });
    }
});


router.put('/edit-main-service' ,async (req, res) => {
    const { old_main_service, new_main_service } = req.body;

    try {
        const service = await SubServices.findOne({main_service: old_main_service });
        if (!service) {
            return res.status(404).json({ message: 'Main service not found' });
        }

        if (!old_main_service || !new_main_service) {
            return res.status(400).json({ message: 'Both old and new main services are required' });
        }
        
        service.main_service = new_main_service;
        await service.save();
        
        res.status(200).json({ message: 'Main service updated successfully!', data: service });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update main service', error });
    }
});


// Delete a main service along with its sub-services
router.delete('/delete-main-service' ,async (req, res) => {
    const { main_service } = req.body;

    try {
        // Find and delete the main service
        const service = await SubServices.findOneAndDelete({ main_service });

        if (!service) {
            return res.status(404).json({ message: 'Main service not found' });
        }

        res.status(200).json({ 
            message: 'Main service and its sub-services deleted successfully!', 
            data: service 
        });
    } catch (error) {
        res.status(500).json({ 
            message: 'Failed to delete main service', 
            error 
        });
    }
});




module.exports = router;
