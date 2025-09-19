import { Card, CardContent, CardMedia, Typography } from "@mui/material";

export default function InfoCard(){
    return(
        <Card sx={{maxWidth:345, margin:'20px auto'}}>
            <CardMedia
                component='img'
                height='140'
                image="https://plus.unsplash.com/premium_photo-1757517371806-adb7e52f0d7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Imagen aleatoria"
            />
            <CardContent>
                <Typography gutterBottom variant="h5">Titulo del Card</Typography>
                <Typography variant="body2" color="text.secondary">Este es un ejemplo de una tarjeta en MUI</Typography>
            </CardContent>

        </Card>
    );
}