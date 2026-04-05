import type { Request, Response } from "express";
import Property from "../models/Property.js";

export const getProperties = async (req: Request, res: Response) => {
    try {
        const properties = await Property.find();
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};

export const seedProperties = async (req: Request, res: Response) => {
    try {
        const count = await Property.countDocuments();
        if (count === 0) {
            await Property.insertMany([
                { 
                    name: "Luxury Villa", 
                    location: "Kathmandu Valley",
                    price: "$450,000",
                    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop"
                },
                { 
                    name: "Lakefront Apartment", 
                    location: "Lakeside, Pokhara",
                    price: "$280,000",
                    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop" 
                },
                { 
                    name: "Modern Duplex", 
                    location: "Lalitpur",
                    price: "$320,000",
                    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" 
                }
            ]);
            res.json({ message: "Seeded properties" });
        } else {
            res.json({ message: "Already seeded" });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error", error });
    }
};
