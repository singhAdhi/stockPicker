import authService from "../auth/auth.service.js";

const authController = {
  async register(req, res, next) {
    try {
      const { email, password, name } = req.body;

      if (!email || !password || !name) {
        return res.status(400).json({
          success: false,
          message: "Email, password and name are required",
        });
      }

      const user = await authService.register(email, password, name);

      res.status(201).json({
        success: true,
        message: "Account created successfully",
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required",
        });
      }

      const { token, user } = await authService.login(email, password);

      res.status(200).json({
        success: true,
        message: "Login successful",
        data: { token, user },
      });
    } catch (error) {
      next(error);
    }
  },

  async getMe(req, res, next) {
    try {
      // req.user was set by authenticate middleware
      const user = await authService.getMe(req.user.userId);

      res.status(200).json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  },
};

export default authController;
