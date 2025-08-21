

int width = 10;
int height = 5;

// Affiche le cadre et la grille
Console.WriteLine("┌──────────┐");
for (int y = 0; y < height; y++)
{
    Console.Write("│");
    for (int x = 0; x < width; x++)
        Console.Write(".");
    Console.WriteLine("│");
}
Console.WriteLine("└──────────┘");

// Place le joueur à x=2, y=3
int offsetY = 1;
Console.SetCursorPosition(1 + 2, offsetY + 3); // X=2, Y=3 dans la grille
Console.Write("@");