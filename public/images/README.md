# Images pour la Hero Section

Pour que la Hero Section fonctionne correctement, vous devez ajouter 5 images d'avatars dans ce dossier :

## Images requises :

1. **avatar-1.jpg** (213x213px minimum) - Avatar principal (grand)
2. **avatar-2.jpg** (140x140px minimum) - Avatar secondaire
3. **avatar-3.jpg** (140x140px minimum) - Avatar secondaire
4. **avatar-4.jpg** (140x140px minimum) - Avatar secondaire
5. **avatar-5.jpg** (100x100px minimum) - Petit avatar

## Format recommandé :
- Format : JPG ou PNG
- Taille : Minimum 200x200px pour une bonne qualité
- Poids : < 100KB par image (optimisé)
- Type : Photos de personnes ou illustrations

## Placeholder temporaire :
En attendant vos vraies images, vous pouvez utiliser des services comme :
- https://i.pravatar.cc/300 (avatars aléatoires)
- https://placehold.co/300x300 (placeholder simple)
- https://ui-avatars.com/api/?size=300&name=User (avatars avec initiales)

## Exemple avec des URLs temporaires :
Vous pouvez temporairement remplacer dans HeroSection.tsx :
```typescript
src="/images/avatar-1.jpg"
// par
src="https://i.pravatar.cc/300?img=1"
```
