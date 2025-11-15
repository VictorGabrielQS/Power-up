import { Heading } from "../components/Heading";
import { Text, Strong, TextLink } from "../components/Text";
import { Logo } from "../components/Logo";
import { Link, useLocation } from "react-router-dom";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { ResetPasswordSuccessLayout } from "../components/ResetPasswordSuccessLayout";

export default function ResetPasswordSuccess() {
  const location = useLocation();
  const email = location.state?.email || "seu-email@example.com";

  return (
    <ResetPasswordSuccessLayout>
      <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-lg 
        rounded-2xl px-10 py-10 max-w-lg w-full text-center space-y-8">

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Logo />
        </div>

        {/* Ícone e status */}
        <div className="flex flex-col items-center space-y-3">
          <div className="w-24 h-24 rounded-full bg-green-500/15 flex items-center justify-center">
            <CheckCircleIcon className="w-12 h-12 text-green-500" />
          </div>

          <Text className="font-semibold text-green-600 dark:text-green-400 text-lg">
            E-mail enviado com sucesso
          </Text>

          <Text className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-md">
            Aguarde a confirmação pelo link enviado para seu e-mail.
          </Text>
        </div>

        {/* Título */}
        <Heading className="text-2xl font-bold">
          Verifique sua caixa de entrada
        </Heading>

        {/* Texto principal */}
        <Text className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-base max-w-md mx-auto">
          Enviamos um link para:
          <br />
          <Strong>{email}</Strong>
          <br /><br />
          Assim que o link for aberto, você poderá definir uma nova senha com segurança.
        </Text>

        {/* Botões */}
        <div className="flex flex-col gap-3 pt-2">

          <Link
            to="/reset-password"
            className="w-full py-3 rounded-lg bg-zinc-900 dark:bg-zinc-700 text-white 
            font-medium hover:bg-zinc-800 dark:hover:bg-zinc-600 transition"
          >
            Trocar e-mail
          </Link>

          <Link
            to="/reset-password"
            state={{ email }}
            className="w-full py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 
            text-zinc-800 dark:text-zinc-200 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-700 transition"
          >
            Reenviar link
          </Link>
        </div>

        {/* Voltar */}
        <Text className="pt-4 text-sm text-zinc-600 dark:text-zinc-400">
          <TextLink as={Link} to="/">
            <Strong>Voltar ao login</Strong>
          </TextLink>
        </Text>

      </div>
    </ResetPasswordSuccessLayout>
  );
}
