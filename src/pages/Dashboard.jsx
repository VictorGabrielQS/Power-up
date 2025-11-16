import { Heading } from "../components/Heading";
import { Logo } from "../components/Logo";
import { DashboardLayout } from "../components/DashboardLayout";

export default function Dashboard() {
    return (
        <DashboardLayout>
            <form className="grid gap-6">
        
                <Logo />
                
                <Heading>Dasboard</Heading>

                
                
                
          
           
            </form>
        </DashboardLayout>
    );
}
