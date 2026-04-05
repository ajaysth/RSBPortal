import type { Response } from "express";
import Favourite from "../models/Favourites.js";
import type { AuthRequest } from "../middleware/auth.js";

// Add a property to favourites
export const addFavourite = async (req: AuthRequest, res: Response) => {
  const { propertyName } = req.body;

  if (!propertyName)
    return res.status(400).json({ message: "Property name required" });

  try {
    const favourite = await Favourite.create({
      userId: req.user.id,
      propertyName,
    });

    res.status(201).json({ message: "Added to favourites", favourite });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Remove a property from favourites
export const removeFavourite = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  try {
    const favourite = await Favourite.findByIdAndDelete(id, {
      match: { userId: req.user.id },
    });

    if (!favourite)
      return res.status(404).json({ message: "Favourite not found" });

    res.json({ message: "Removed from favourites" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Get all favourites of logged-in user
export const getFavourites = async (req: AuthRequest, res: Response) => {
  try {
    const favourites = await Favourite.find({ userId: req.user.id });
    res.json(favourites);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
