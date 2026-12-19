/** Bilingual copy for `/account`. Kept in one place so the components stay presentational. */
export function getAccountCopy(isSpanish: boolean) {
  const t = (es: string, en: string) => (isSpanish ? es : en);

  return {
    eyebrow: t("CUENTA // SEGURIDAD", "ACCOUNT // SECURITY"),
    title: t("Tu cuenta, bajo tu control.", "Your account, under your control."),
    titleAccent: t("bajo tu control.", "under your control."),
    lead: t(
      "Tu cuenta de Looma One guarda tus créditos de Studio y se conecta a Looma Docs. Protégela con verificación en dos pasos y revisa cada cambio sensible.",
      "Your Looma One account holds your Studio credits and connects to Looma Docs. Protect it with two-step verification and review every sensitive change."
    ),
    unconfigured: t(
      "La autenticación aún no está configurada en este entorno.",
      "Authentication is not configured in this environment yet."
    ),
    nav: {
      profile: t("Perfil", "Profile"),
      security: t("Seguridad", "Security"),
      credits: t("Créditos", "Credits"),
      subscription: t("Suscripción", "Subscription"),
      danger: t("Zona de peligro", "Danger zone"),
    },
    common: {
      save: t("Guardar cambios", "Save changes"),
      saving: t("Guardando…", "Saving…"),
      cancel: t("Cancelar", "Cancel"),
      continue: t("Continuar", "Continue"),
      working: t("Procesando…", "Working…"),
      codeLabel: t("Código de tu app de autenticación", "Authenticator app code"),
      codeHint: t(
        "Por seguridad, confirma con un código nuevo de 6 dígitos.",
        "For safety, confirm with a fresh 6-digit code."
      ),
      codeInvalid: t("Ingresa el código de 6 dígitos.", "Enter the 6-digit code."),
      codeWrong: t(
        "Código incorrecto o vencido. Inténtalo de nuevo.",
        "That code is incorrect or expired. Try again."
      ),
      reauth: t(
        "Por seguridad, vuelve a iniciar sesión para continuar. Después regresarás aquí.",
        "For your security, sign in again to continue. You will come back here afterwards."
      ),
      reauthButton: t("Iniciar sesión de nuevo", "Sign in again"),
      tooMany: t(
        "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
        "Too many attempts. Wait a few minutes and try again."
      ),
      generic: t(
        "No se pudo completar la acción. Inténtalo de nuevo.",
        "We could not complete that. Please try again."
      ),
    },
    profile: {
      title: t("Perfil", "Profile"),
      description: t(
        "Cómo te ven en Looma One y en tu espacio de Looma Docs.",
        "How you appear in Looma One and your Looma Docs workspace."
      ),
      nameLabel: t("Nombre", "Display name"),
      nameShort: t("Usa al menos 2 caracteres.", "Use at least 2 characters."),
      nameLong: t("Máximo 60 caracteres.", "60 characters maximum."),
      nameInvalid: t(
        "El nombre contiene caracteres no permitidos.",
        "That name has characters that are not allowed."
      ),
      nameSaved: t("Nombre actualizado.", "Name updated."),
      avatar: t("Foto de perfil", "Profile picture"),
      avatarHint: t(
        "PNG, JPG o WebP de hasta 5 MB. La recortamos y la optimizamos a 256 px.",
        "PNG, JPG or WebP up to 5 MB. We crop and optimise it to 256 px."
      ),
      avatarUpload: t("Subir foto", "Upload photo"),
      avatarReplace: t("Cambiar foto", "Change photo"),
      avatarRemove: t("Quitar", "Remove"),
      avatarBadType: t("Usa una imagen PNG, JPG o WebP.", "Use a PNG, JPG or WebP image."),
      avatarTooBig: t("La imagen supera 5 MB.", "That image is larger than 5 MB."),
      avatarFailed: t("No se pudo subir la foto.", "We could not upload that photo."),
      avatarSaved: t("Foto actualizada.", "Photo updated."),
      avatarRemoved: t("Foto eliminada.", "Photo removed."),
      memberSince: t("Miembro desde", "Member since"),
      signedInWith: t("Acceso con", "Sign-in methods"),
    },
    email: {
      title: t("Correo electrónico", "Email address"),
      description: t(
        "Para cambiarlo confirmaremos desde tu correo actual y desde el nuevo.",
        "To change it we confirm from both your current and your new address."
      ),
      current: t("Correo actual", "Current email"),
      newLabel: t("Nuevo correo", "New email"),
      invalid: t(
        "Ingresa un correo válido y distinto al actual.",
        "Enter a valid email different from the current one."
      ),
      sent: t(
        "Te enviamos un enlace a ambos correos. El cambio se aplica cuando confirmes los dos.",
        "We sent a link to both inboxes. The change applies once you confirm both."
      ),
      pending: (address: string) =>
        t(
          `Cambio pendiente a ${address}. Confirma desde ambos correos.`,
          `Change to ${address} is pending. Confirm from both inboxes.`
        ),
      submit: t("Cambiar correo", "Change email"),
    },
    password: {
      title: t("Contraseña", "Password"),
      description: t(
        "Al cambiarla cerramos tus demás sesiones y te avisamos por correo.",
        "Changing it signs out your other sessions and we notify you by email."
      ),
      noPassword: t(
        "Tu cuenta entra con un proveedor externo. Puedes crear una contraseña para tener otra forma de acceso.",
        "Your account signs in with an external provider. You can add a password as another way in."
      ),
      current: t("Contraseña actual", "Current password"),
      next: t("Nueva contraseña", "New password"),
      confirm: t("Confirmar nueva contraseña", "Confirm new password"),
      mismatch: t("Las contraseñas no coinciden.", "The passwords do not match."),
      tooShort: t(
        "La contraseña debe tener al menos 12 caracteres.",
        "Password must be at least 12 characters long."
      ),
      tooWeak: t(
        "Es demasiado débil. Mezcla mayúsculas, minúsculas, números y símbolos, o usa una frase larga.",
        "That is too weak. Mix cases, numbers and symbols, or use a long passphrase."
      ),
      same: t(
        "La nueva contraseña debe ser distinta a la actual.",
        "The new password must differ from the current one."
      ),
      wrongCurrent: t("La contraseña actual es incorrecta.", "The current password is incorrect."),
      saved: t(
        "Contraseña actualizada. Cerramos tus demás sesiones.",
        "Password updated. Your other sessions were signed out."
      ),
      submit: t("Actualizar contraseña", "Update password"),
      strength: t("Seguridad: ", "Strength: "),
    },
    mfa: {
      title: t("Verificación en dos pasos", "Two-step verification"),
      description: t(
        "Pide un código de tu app de autenticación al iniciar sesión y antes de cambios sensibles.",
        "Asks for a code from your authenticator app at sign-in and before sensitive changes."
      ),
      on: t("Activada", "On"),
      off: t("Desactivada", "Off"),
      offWarning: t(
        "Recomendado: tu cuenta guarda créditos y se conecta a Looma Docs. Actívala ahora.",
        "Recommended: your account holds credits and connects to Looma Docs. Turn it on now."
      ),
      enable: t("Activar verificación en dos pasos", "Turn on two-step verification"),
      addDevice: t("Agregar otro dispositivo", "Add another device"),
      scan: t(
        "Escanea el código QR con Google Authenticator, 1Password, Authy o similar.",
        "Scan the QR code with Google Authenticator, 1Password, Authy or similar."
      ),
      manual: t("¿No puedes escanear? Escribe esta clave:", "Can’t scan? Enter this key:"),
      enterCode: t(
        "Escribe el código de 6 dígitos para terminar",
        "Enter the 6-digit code to finish"
      ),
      verify: t("Verificar y activar", "Verify and turn on"),
      enabled: t("Verificación en dos pasos activada.", "Two-step verification is on."),
      removed: t("Dispositivo eliminado.", "Device removed."),
      remove: t("Eliminar", "Remove"),
      removeTitle: t("Eliminar este dispositivo", "Remove this device"),
      removeLastBody: t(
        "Es tu único dispositivo: tu cuenta quedará sin verificación en dos pasos y será más fácil de vulnerar.",
        "This is your only device: your account will lose two-step verification and become easier to compromise."
      ),
      removeBody: t(
        "Dejará de aceptarse el código de este dispositivo.",
        "Codes from this device will stop working."
      ),
      backupTitle: t("No te quedes fuera", "Don’t lock yourself out"),
      backupBody: t(
        "Looma One no genera códigos de recuperación. Guarda la clave de configuración en tu gestor de contraseñas o agrega un segundo dispositivo; si pierdes tu único autenticador no podrás entrar.",
        "Looma One doesn’t issue recovery codes. Keep the setup key in your password manager or add a second device; if you lose your only authenticator you can’t sign in."
      ),
      devices: t("Dispositivos", "Devices"),
      added: t("Agregado", "Added"),
      enrollFailed: t("No se pudo iniciar la configuración.", "We could not start the setup."),
    },
    sessions: {
      title: t("Sesiones", "Sessions"),
      description: t(
        "Si usaste Looma One en un equipo ajeno o sospechas de actividad rara, cierra el resto de sesiones.",
        "If you used Looma One on a shared computer or suspect odd activity, sign out of every other session."
      ),
      lastSignIn: t("Último inicio de sesión", "Last sign-in"),
      others: t("Cerrar las demás sesiones", "Sign out other sessions"),
      othersDone: t("Cerramos tus demás sesiones.", "Your other sessions were signed out."),
      thisDevice: t("Cerrar sesión en este equipo", "Sign out on this device"),
    },
    notifications: {
      title: t("Avisos por correo", "Email alerts"),
      body: t(
        "Te escribimos cuando cambia tu correo o contraseña, cuando se activa o quita un método de verificación y cuando alguien pide restablecer tu contraseña. Si no fuiste tú, cambia tu contraseña y cierra tus sesiones.",
        "We email you when your address or password changes, when a verification method is added or removed, and when someone requests a password reset. If it wasn’t you, change your password and sign out your sessions."
      ),
    },
    credits: {
      title: t("Créditos de IA", "AI credits"),
      description: t(
        "Tu saldo disponible para imagen, video y edición con IA. Incluye los créditos de tu plan y los que compres aparte.",
        "Your available balance for AI image, video and editing. It includes your plan\u2019s credits and any you buy separately."
      ),
      loading: t("Cargando tu saldo…", "Loading your balance…"),
      loadFailed: t(
        "No pudimos cargar tu saldo. Inténtalo de nuevo en unos minutos.",
        "We couldn\u2019t load your balance. Please try again in a few minutes."
      ),
      retry: t("Reintentar", "Retry"),
      notConfigured: t(
        "La facturación aún no está conectada en este entorno.",
        "Billing is not connected in this environment yet."
      ),
      unavailable: t(
        "Tu saldo no está disponible por ahora. Inténtalo más tarde.",
        "Your balance isn\u2019t available right now. Try again later."
      ),
      balance: t("Créditos disponibles", "Credits available"),
      empty: t(
        "Aún no tienes créditos. Compra un paquete o elige la cantidad que necesites.",
        "You have no credits yet. Buy a pack or choose the amount you need."
      ),
      buy: t("Comprar créditos", "Buy credits"),
    },
    subscription: {
      title: t("Suscripción de Looma Studio", "Looma Studio subscription"),
      description: t(
        "Consulta tu plan y tus créditos de IA, y suspende o reanuda tu suscripción.",
        "See your plan and AI credits, and pause or resume your subscription."
      ),
      loading: t("Cargando tu suscripción…", "Loading your subscription…"),
      notConfigured: t(
        "La facturación aún no está conectada en este entorno.",
        "Billing is not connected in this environment yet."
      ),
      none: t(
        "Aún no tienes una suscripción activa de Looma Studio.",
        "You don’t have an active Looma Studio subscription yet."
      ),
      plans: t("Ver planes", "See plans"),
      loadFailed: t(
        "No pudimos cargar tu suscripción. Inténtalo de nuevo en unos minutos.",
        "We couldn’t load your subscription. Please try again in a few minutes."
      ),
      retry: t("Reintentar", "Retry"),
      plan: t("Plan", "Plan"),
      renews: t("Se renueva el", "Renews on"),
      endsOn: t("Termina el", "Ends on"),
      pausedSince: t(
        "Pausada. Tu acceso de pago está detenido.",
        "Paused. Your paid access is on hold."
      ),
      resumesOn: (date: string) => t(`Se reanuda el ${date}.`, `Resumes on ${date}.`),
      pauseScheduled: (date: string) =>
        t(
          `Se pausará al terminar tu periodo pagado (${date}). Conservas el acceso hasta entonces.`,
          `It will pause when your paid period ends (${date}). You keep access until then.`
        ),
      cancelScheduled: t(
        "Tu suscripción está programada para cancelarse al final del periodo.",
        "Your subscription is set to cancel at the end of the period."
      ),
      pastDue: t(
        "Hay un pago pendiente. Actualiza tu método de pago desde el portal de facturación.",
        "A payment is overdue. Update your payment method from the billing portal."
      ),
      state: {
        active: t("Activa", "Active"),
        trialing: t("En prueba", "Trial"),
        past_due: t("Pago pendiente", "Past due"),
        paused: t("Pausada", "Paused"),
      },
      pause: t("Suspender suscripción…", "Pause subscription…"),
      pauseTitle: t("¿Suspender tu suscripción?", "Pause your subscription?"),
      pauseBody: t(
        "Se detiene el cobro al terminar tu periodo pagado y conservas el acceso hasta entonces. Mientras esté pausada no recibirás nuevos créditos. Puedes reanudarla cuando quieras.",
        "Billing stops when your paid period ends and you keep access until then. While paused you won’t receive new credits. You can resume any time."
      ),
      pausePhrase: t("pausar mi suscripción", "pause my subscription"),
      pauseConfirm: t("Suspender suscripción", "Pause subscription"),
      resume: t("Reanudar suscripción…", "Resume subscription…"),
      resumeScheduled: t("Cancelar la pausa programada…", "Cancel the scheduled pause…"),
      resumeTitle: t("¿Reanudar tu suscripción?", "Resume your subscription?"),
      resumeBody: t(
        "Si ya estaba pausada, se te cobrará de inmediato el nuevo periodo y recuperas tus créditos.",
        "If it was already paused, you are charged right away for the new period and your credits come back."
      ),
      resumeConfirm: t("Reanudar", "Resume"),
      manage: t("Facturas y método de pago", "Invoices and payment method"),
      notAllowed: t(
        "Tu plan no permite pausar desde aquí. Usa el portal de facturación o escríbenos desde Contacto.",
        "Your plan can’t be paused from here. Use the billing portal or contact us."
      ),
      paymentFailed: t(
        "El pago no se pudo procesar. Revisa tu método de pago en el portal de facturación.",
        "The payment didn’t go through. Check your payment method in the billing portal."
      ),
      conflict: t(
        "Esa acción ya no aplica al estado actual de tu suscripción. Recarga la página.",
        "That action no longer applies to your subscription’s current state. Reload the page."
      ),
    },
    danger: {
      title: t("Eliminar cuenta", "Delete account"),
      description: t(
        "Borra tu cuenta, tu perfil y el acceso a Looma Docs y Studio. No se puede deshacer.",
        "Deletes your account, profile and access to Looma Docs and Studio. This can’t be undone."
      ),
      open: t("Eliminar mi cuenta…", "Delete my account…"),
      dialogTitle: t(
        "¿Seguro que quieres eliminar tu cuenta?",
        "Are you sure you want to delete your account?"
      ),
      dialogBody: t(
        "Perderás de forma permanente tus créditos sin usar, tu perfil y tu acceso. Cancela tu suscripción antes si tienes una activa.",
        "You will permanently lose your unused credits, profile and access. Cancel your subscription first if you have an active one."
      ),
      phrase: t("eliminar mi cuenta", "delete my account"),
      typeToConfirm: (phrase: string) =>
        t(`Escribe «${phrase}» para habilitar el botón`, `Type “${phrase}” to enable the button`),
      confirm: t("Eliminar cuenta definitivamente", "Delete account permanently"),
      unavailable: t(
        "La eliminación no está disponible en este entorno. Escríbenos desde Contacto.",
        "Deletion is not available in this environment. Contact us from the Contact page."
      ),
      failed: t(
        "No se pudo eliminar la cuenta. Inténtalo de nuevo.",
        "We could not delete the account. Please try again."
      ),
    },
  };
}

export type AccountCopy = ReturnType<typeof getAccountCopy>;
