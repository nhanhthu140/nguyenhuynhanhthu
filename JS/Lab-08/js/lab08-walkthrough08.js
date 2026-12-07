//	this	variable	has	global	scope
var	boxClass	=	'movingDiv';
function	outputBox(num)	
{
    box	=	"<div	class='"	+	boxClass	+	"'	id='div"	+	num	+	"'>";
    box += "This	is	div " + num;
    box += "</div>";
    return box;
}
/*document.write("<div	class='movingDiv'	id='div1'>");
    document.write("This	is	div	1");
    document.write("</div>");

*/

