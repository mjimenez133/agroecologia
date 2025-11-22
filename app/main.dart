import 'package:flutter/material.dart';

void main() {
  runApp(const AgroApp());
}

class AgroApp extends StatelessWidget {
  const AgroApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'AgroApp',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF3B7A3C)),
        useMaterial3: true,
        fontFamily: 'Roboto',
      ),
      home: const PortadaScreen(),
    );
  }
}

class Indicador {
  final int id;
  final String nombre;
  final String descripcion;
  final List<String> niveles;

  const Indicador({
    required this.id,
    required this.nombre,
    required this.descripcion,
    required this.niveles,
  });
}

const indicadoresFlutter = <Indicador>[
  Indicador(
    id: 1,
    nombre: 'Conectividad entre el paisaje y el agrosistema',
    descripcion:
        'Revisa si la finca tiene árboles, monte o cercas vivas conectadas con el paisaje de alrededor.',
    niveles: [
      'No hay arbolitos ni monte.',
      'Hay pocos árboles lejos de los cultivos.',
      'Hay arbolitos cerca de los cultivos.',
      'Hay bastantes árboles o cercas vivas.',
      'La finca está bien conectada con el paisaje natural.',
    ],
  ),
  // ... añade los otros 9 indicadores igual que en app.js
];

class PortadaScreen extends StatelessWidget {
  const PortadaScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [Color(0xFFFDF5E6), Color(0xFFF3E0B5)],
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
          ),
        ),
        padding: const EdgeInsets.all(16),
        child: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              // Aquí puedes usar Image.asset('assets/portada1.png', ..)
              const Icon(Icons.agriculture, size: 96, color: Color(0xFF3B7A3C)),
              const SizedBox(height: 16),
              const Text(
                'Indicadores de Sostenibilidad\npara la Transición Agroecológica Predial',
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontSize: 22,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFF234225),
                ),
              ),
              const SizedBox(height: 12),
              const Text(
                'Guía educativa para la evaluación y planificación de la finca.',
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              FilledButton(
                onPressed: () {
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => const ListaIndicadoresScreen(),
                    ),
                  );
                },
                child: const Text('Entrar a la guía'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class ListaIndicadoresScreen extends StatelessWidget {
  const ListaIndicadoresScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Indicadores de sostenibilidad'),
      ),
      body: ListView.separated(
        padding: const EdgeInsets.all(12),
        itemCount: indicadoresFlutter.length,
        separatorBuilder: (_, __) => const SizedBox(height: 8),
        itemBuilder: (context, index) {
          final ind = indicadoresFlutter[index];
          return Card(
            elevation: 2,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
            ),
            child: ListTile(
              title: Text(ind.nombre),
              subtitle: Text(ind.descripcion),
              trailing: const Icon(Icons.chevron_right),
              onTap: () {
                Navigator.of(context).push(
                  MaterialPageRoute(
                    builder: (_) => DetalleIndicadorScreen(indicador: ind),
                  ),
                );
              },
            ),
          );
        },
      ),
    );
  }
}

class DetalleIndicadorScreen extends StatefulWidget {
  final Indicador indicador;

  const DetalleIndicadorScreen({super.key, required this.indicador});

  @override
  State<DetalleIndicadorScreen> createState() => _DetalleIndicadorScreenState();
}

class _DetalleIndicadorScreenState extends State<DetalleIndicadorScreen> {
  int? nivelSeleccionado;

  @override
  Widget build(BuildContext context) {
    final ind = widget.indicador;

    return Scaffold(
      appBar: AppBar(
        title: Text(ind.nombre),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            Text(
              ind.descripcion,
              style: const TextStyle(fontSize: 15),
            ),
            const SizedBox(height: 16),
            Expanded(
              child: ListView.builder(
                itemCount: ind.niveles.length,
                itemBuilder: (context, i) {
                  final nivel = i + 1;
                  final seleccionado = nivelSeleccionado == nivel;
                  return Card(
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                      side: BorderSide(
                        color: seleccionado
                            ? const Color(0xFF3B7A3C)
                            : Colors.grey.shade300,
                      ),
                    ),
                    child: ListTile(
                      title: Text('$nivel. ${ind.niveles[i]}'),
                      onTap: () {
                        setState(() {
                          nivelSeleccionado = nivel;
                        });
                      },
                    ),
                  );
                },
              ),
            ),
            const SizedBox(height: 8),
            _SemaforoWidget(nivel: nivelSeleccionado),
          ],
        ),
      ),
    );
  }
}

class _SemaforoWidget extends StatelessWidget {
  final int? nivel;

  const _SemaforoWidget({required this.nivel});

  @override
  Widget build(BuildContext context) {
    Color rojo = Colors.red.withOpacity(0.2);
    Color amarillo = Colors.yellow.withOpacity(0.2);
    Color verde = Colors.green.withOpacity(0.2);
    String mensaje = 'Selecciona un nivel para ver el semáforo.';

    if (nivel != null) {
      if (nivel == 1 || nivel == 2) {
        rojo = Colors.red;
        mensaje =
            'Rojo: se necesitan cambios fuertes en este indicador de la finca.';
      } else if (nivel == 3) {
        amarillo = Colors.yellow.shade700;
        mensaje =
            'Amarillo: va en camino, pero todavía hay varias cosas por mejorar.';
      } else if (nivel == 4 || nivel == 5) {
        verde = Colors.green;
        mensaje =
            'Verde: la finca va muy bien en este indicador, puede ser ejemplo para otras.';
      }
    }

    return Column(
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            _luz(rojo),
            const SizedBox(width: 12),
            _luz(amarillo),
            const SizedBox(width: 12),
            _luz(verde),
          ],
        ),
        const SizedBox(height: 8),
        Text(
          mensaje,
          textAlign: TextAlign.center,
        ),
      ],
    );
  }

  Widget _luz(Color color) {
    return Container(
      width: 22,
      height: 22,
      decoration: BoxDecoration(
        color: color,
        shape: BoxShape.circle,
      ),
    );
  }
}
