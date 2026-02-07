import json

# Schéma JSON pour les données client
client_schema = {
    "type": "object",
    "properties": {
        "nom_complet": {"type": "string"},
        "telephone": {"type": "string"},
        "adresse": {
            "type": "object",
            "properties": {
                "rue": {"type": "string"},
                "numero": {"type": "string"},
                "code_postal": {"type": "string"},
                "ville": {"type": "string"}
            },
            "required": ["rue", "numero", "code_postal", "ville"]
        },
        "autres_informations": {"type": "string"}
    },
    "required": ["nom_complet", "telephone", "adresse"]
}

def validate_data(data):
    """Valide les données par rapport au schéma JSON."""
    try:
        from jsonschema import validate
        validate(instance=data, schema=client_schema)
        return True
    except Exception as e:
        print(f"Erreur de validation: {e}")
        return False

if __name__ == '__main__':
    # Exemple de données client valides
    client_data = {
        "nom_complet": "Jean Dupont",
        "telephone": "+41791234567",
        "adresse": {
            "rue": "Rue du Lac",
            "numero": "10",
            "code_postal": "1000",
            "ville": "Lausanne"
        },
        "autres_informations": "Sonnette à l'entrée principale."
    }

    # Valider les données
    if validate_data(client_data):
        print("Les données sont valides.")

    # Convertir en JSON
    json_data = json.dumps(client_data, indent=4)
    print(json_data)
