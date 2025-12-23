# How to Fix "Application-specific password required"

The error `534-5.7.9 Application-specific password required` means you are using your regular Gmail password, but Google requires a special **App Password** for security.

## Steps to Generate an App Password

1.  **Go to your Google Account**:
    *   Visit [https://myaccount.google.com/](https://myaccount.google.com/)
    *   Click on **Security** in the left sidebar.

2.  **Enable 2-Step Verification** (if not already enabled):
    *   Under "How you sign in to Google", make sure **2-Step Verification** is turned **ON**.

3.  **Generate App Password**:
    *   Go to the search bar at the top of the page and search for **"App passwords"**.
    *   Click on **App passwords**.
    *   You may need to sign in again.
    *   **App name**: Enter a name like `Mental Health Bot`.
    *   Click **Create**.

4.  **Copy the Password**:
    *   Google will show you a 16-character password (e.g., `abcd efgh ijkl mnop`).
    *   **Copy this password**.

5.  **Update your `.env` file**:
    *   Open `d:\androidprojects\mjrproj\backend\.env`.
    *   Find `EMAIL_PASS`.
    *   Replace your current password with the 16-character App Password (remove any spaces).

    ```env
    EMAIL_PASS=abcdefghijklmnop
    ```

6.  **Restart Backend**:
    *   Stop the server (Ctrl+C).
    *   Run `npm start` again.

Your email alerts should now work correctly!
