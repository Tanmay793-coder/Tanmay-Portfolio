import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import MicrosoftEntraID from 'next-auth/providers/microsoft-entra-id';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      authorization: {
        params: {
          scope:
            'openid email profile https://www.googleapis.com/auth/gmail.modify https://www.googleapis.com/auth/calendar.readonly'
        }
      }
    }),
    MicrosoftEntraID({
      authorization: {
        params: {
          scope: 'openid profile email offline_access Mail.Read Mail.Send Calendars.Read'
        }
      }
    })
  ],
  session: { strategy: 'jwt' },
  pages: { signIn: '/dashboard' }
});
