import { Injectable, ServiceUnavailableException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as nodemailer from "nodemailer";

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>("SMTP_HOST")!,
      port: Number(this.configService.get<string>("SMTP_PORT")),
      secure: false,
      auth: {
        user: this.configService.get<string>("SMTP_USER")!,
        pass: this.configService.get<string>("SMTP_PASS")!,
      },
    });
  }

  async sendActivationMail(entity: {
    email: string;
    fullName: string;
    activation_link: string;
  }): Promise<void> {
    const activationLink = `${this.configService.get<string>(
      "APP_URL"
    )}/auth/activate/${entity.activation_link}`;
    const mailOptions = {
      from: this.configService.get<string>("SMTP_FROM"),
      to: entity.email,
      subject: "Activate Your Account",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>Hello, ${entity.fullName}!</h2>
          <p>Thank you for registering.</p>
          <p>Please activate your account by clicking the link below:</p>
          <a href="${activationLink}" style="display: inline-block; padding: 10px 20px; color: white; background-color: #007bff; text-decoration: none; border-radius: 5px;">Activate Account</a>
          <p style="margin-top: 20px;">If you did not sign up, please ignore this email.</p>
        </div>
      `,
    };
    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error("Failed to send activation email:", error);
      throw new ServiceUnavailableException("Failed to send activation email");
    }
  }

  // Send reset password mail (works for any entity with email, fullName, reset_link)
  async sendResetMail(entity: {
    email: string;
    fullName: string;
    reset_link: string;
  }): Promise<void> {
    const resetLink = `${this.configService.get<string>(
      "APP_URL"
    )}/auth/reset-password/${entity.reset_link}`;
    const mailOptions = {
      from: this.configService.get<string>("SMTP_FROM"),
      to: entity.email,
      subject: "Reset Your Password",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>Password Reset Request</h2>
          <p>We received a request to reset your password.</p>
          <p>Click the link below to set a new password:</p>
          <a href="${resetLink}" style="display: inline-block; padding: 10px 20px; color: white; background-color: #dc3545; text-decoration: none; border-radius: 5px;">Reset Password</a>
          <p style="margin-top: 20px;">If you did not request this, you can safely ignore this email.</p>
        </div>
      `,
    };
    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error("Failed to send reset email:", error);
      throw new ServiceUnavailableException("Failed to send reset email");
    }
  }

  // Send account activated notification
  async sendActivatedNotification(entity: {
    email: string;
    fullName: string;
  }): Promise<void> {
    const mailOptions = {
      from: this.configService.get<string>("SMTP_FROM"),
      to: entity.email,
      subject: "Account Activated",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
          <h2>🎉 Your Account Has Been Activated!</h2>
          <p>Dear <strong>${entity.fullName}</strong>,</p>
          <p>Your account has been successfully activated.</p>
          <p>You can now log in and start using the platform.</p>
          <br/>
          <p>Thank you for joining us!</p>
          <p>— The Team</p>
        </div>
      `,
    };
    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error("Failed to send activation notification:", error);
      throw new ServiceUnavailableException(
        "Failed to send activation notification"
      );
    }
  }

  // Notify admins about new manager registration (expects manager: {email, fullName, id}, admins: array of {email})
  async notifyAdminsToActivateManager(
    manager: { email: string; fullName: string; id: number },
    admins: { email: string }[]
  ): Promise<void> {
    const adminEmails = admins.map((admin) => admin.email);
    const adminPanelLink = `${this.configService.get<string>(
      "APP_URL"
    )}/auth/activate-manager/${manager.id}`;

    const mailOptions = {
      from: this.configService.get<string>("SMTP_FROM"),
      to: adminEmails,
      subject: "Manager Activation Required",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>🛂 Manager Activation Needed</h2>
          <p>A new manager <strong>${manager.fullName}</strong> has registered.</p>
          <p>Please review and activate their account:</p>
          <a href="${adminPanelLink}" style="display: inline-block; padding: 10px 20px; background-color: #17a2b8; color: white; text-decoration: none; border-radius: 5px;">Activate Manager</a>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error("Failed to notify admins:", error);
      throw new ServiceUnavailableException("Failed to notify admins");
    }
  }

  // Notify manager about reservation activation (can be adapted to teacher/student if needed)
  async notifyManagerToActivateReservation(
    manager: { email: string; fullName: string },
    reservation: { id: number; date: Date; details: string }
  ): Promise<void> {
    const activationLink = `${this.configService.get<string>(
      "APP_URL"
    )}/manager/reservation/activate/${reservation.id}`;

    const mailOptions = {
      from: this.configService.get<string>("SMTP_FROM"),
      to: manager.email,
      subject: "Reservation Requires Activation",
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2>🛎️ Reservation Needs Approval</h2>
          <p>Hello <strong>${manager.fullName}</strong>,</p>
          <p>A new reservation has been created and needs your approval:</p>
          <ul>
            <li><strong>Date:</strong> ${reservation.date.toLocaleString()}</li>
            <li><strong>Details:</strong> ${reservation.details}</li>
          </ul>
          <p>Please activate the reservation by clicking the button below:</p>
          <a href="${activationLink}" style="display: inline-block; padding: 10px 20px; background-color: #ffc107; color: black; text-decoration: none; border-radius: 5px;">Activate Reservation</a>
          <p>If you have questions, log into the manager dashboard for more information.</p>
        </div>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error(
        "Failed to send reservation activation email to manager:",
        error
      );
      throw new ServiceUnavailableException(
        "Failed to send reservation activation email"
      );
    }
  }
  async sendCredentialsIfEmailExists(entity: {
    fullName: string;
    email?: string | null;
    uniqueId: string;
    password: string;
    role: string;
  }): Promise<{ uniqueId: string; password: string }> {
    if (!entity.email) {
      // No email provided, return credentials without sending
      return {
        uniqueId: entity.uniqueId,
        password: entity.password,
      };
    }

    const mailOptions = {
      from: this.configService.get<string>("SMTP_FROM"),
      to: entity.email,
      subject: `Your ${entity.role} Account Credentials`,
      html: `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h2>Welcome, ${entity.fullName}!</h2>
        <p>Your account has been created with the role of <strong>${entity.role}</strong>.</p>
        <p>Here are your login credentials:</p>
        <ul>
          <li><strong>Username:</strong> ${entity.uniqueId}</li>
          <li><strong>Password:</strong> ${entity.password}</li>
        </ul>
        <p>Please log in and change your password immediately for security.</p>
        <br/>
        <p>Thanks,</p>
        <p>The Team</p>
      </div>
    `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error("Failed to send credentials email:", error);
      throw new ServiceUnavailableException("Failed to send credentials email");
    }

    return {
      uniqueId: entity.uniqueId,
      password: entity.password,
    };
  }
}
