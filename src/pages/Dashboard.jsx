import { Heading } from "../components/Heading";
import { DashboardLayout } from "../components/DashboardLayout";
import { Navbar } from "../components/Navbar";
import { motion } from "framer-motion";
import { DashCard } from "../components/Card";

export default function Dashboard() {

    const alunos = 5;
    const valorFaturadoMensal = 12430;
    const acessos = 5;
    const tarefasPendentes = 3;

    return (
        <DashboardLayout>
            <Navbar />

            {/* Título */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10"
            >
                <Heading className="text-3xl">Dashboard</Heading>
            </motion.div>



            {/* Cards */}
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8"
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.15 }
                    }
                }}
            >

                <DashCard title="Alunos" value={alunos} icon="👤" />
                <DashCard title="Faturamento Mensal" value={valorFaturadoMensal} icon="💰" />
                <DashCard title="Tarefas Pendentes" value={tarefasPendentes} icon="🛒" />
                <DashCard title="Acessos" value={acessos} icon="📈" />

            </motion.div>






        </DashboardLayout>
    );
}
