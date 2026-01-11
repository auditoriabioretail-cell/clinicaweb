import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { nombreCompleto, email, telefono, nombreClinica, cargo, numEmpleados, mensaje } = body;

    // Validación básica
    if (!nombreCompleto || !email || !nombreClinica) {
      return NextResponse.json(
        { error: "Nombre, email y nombre de clínica son requeridos" },
        { status: 400 }
      );
    }

    // Verificar si el email ya existe
    const existingLead = await prisma.lead.findUnique({
      where: { email },
    });

    if (existingLead) {
      return NextResponse.json(
        { error: "Este email ya está registrado. Nos pondremos en contacto pronto." },
        { status: 409 }
      );
    }

    // Crear el lead
    const lead = await prisma.lead.create({
      data: {
        nombreCompleto,
        email,
        telefono: telefono || null,
        nombreClinica,
        cargo: cargo || null,
        numEmpleados: numEmpleados || null,
        mensaje: mensaje || null,
        origen: "web",
        estado: "nuevo",
      },
    });

    return NextResponse.json(
      { 
        success: true, 
        message: "¡Registro exitoso! Nos pondremos en contacto pronto.",
        leadId: lead.id 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json(
      { error: "Error al procesar el registro. Por favor, intenta de nuevo." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(leads);
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { error: "Error al obtener los registros" },
      { status: 500 }
    );
  }
}
